const userModel = require('../models/userModel')
const bcrypt = require('bcryptjs')
const { genSalt } = require('bcryptjs');
const JWT = require('jsonwebtoken')

const registerController = async (req, res) => {
    try {
        const { username, email, password, phone, address, interest} = req.body
        if(!username || !email || !password || !phone || !address){
            return res.status(500).send({
                success: true,
                message: 'Semua kolom wajib diisi'
            })
        }
        const existing = await userModel.findOne({email})
        const salt = bcrypt.genSaltSync(10)
        const hashedPassword = await bcrypt.hash(password, salt)
        if(existing){
            return res.status(500).send({
                success: true,
                message: 'Email sudah ada'
            })
        }
        const user = await userModel.create({username, email, password: hashedPassword, address, phone, interest})
        res.status(201).send({
            success: true,
            message: 'Pendaftaran berhasil'
        })


    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            message: 'Error in register API',
            error
        })
        
    }
};

const loginController = async (req, res) => {
    try {
        const {username, password} = req.body
        if(!username || !password ){
            return res.status(500).send({
                success: false,
                message: "Semua data wajib diisi"
            })
        }
        const user = await userModel.findOne({username})
        if(!user){
            return res.status(400).send({
                success: false,
                message: "Pengguna tidak ditemukan"
            })
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.status(500).send({
                success: false,
                message: "Username atau password salah"
            })
        }
        const token = JWT.sign({id: user._id}, process.env.JWT_SECRET, {
            expiresIn: '7d'
        })
        user.password = undefined

        res.status(200).send({
            success: true,
            message: 'Login berhasil',
            token,
            user
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            message: "Error pada API login",
            error
        })
    }
}

module.exports = { registerController, loginController };
