const userModel = require("../models/userModel")
const bcrypt = require("bcryptjs")

const getUserController = async (req, res) => {
    // res.status(200).send("user data")
    try {
        const user = await userModel.findById({_id: req.body.id })

        // console.log(req.body.id)
        if(!user){
            return res.status(404).send({
                success: false,
                message: "Pengguna tidak ditemukan"
            })
        }

        user.password = undefined
        res.status(200).send({
            success: true,
            message: 'Get user successfully',
            user
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            message: "Error pada API user",
            error
        })
    }
}
const updateUserController = async (req, res) => {
    // res.status(200).send("user data")
    try {
        const user = await userModel.findById({_id: req.body.id })

        // console.log(req.body.id)
        if(!user){
            return res.status(404).send({
                success: false,
                message: "Pengguna tidak ditemukan"
            })
        }

        const {username, phone, address, interest} = req.body
        if(username) user.username = username
        if(phone) user.phone = phone
        if(address) user.address = address
        if(interest) user.interest = interest

        await user.save()

        res.status(200).send({
            success: true,
            message: 'Update user successfully',
            user
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            message: "Error pada API user",
            error
        })
    }
}

const updatePasswordController = async (req, res) => {
    try {
        const user = await userModel.findById(req.body.id)

        if(!user){
            return res.status(500).send({
                success: false,
                message: "Pengguna tidak ditemukan"
            })
        }

        const {oldPassword, newPassword} = req.body
        if(!oldPassword || !newPassword){
            return res.status(500).send({
                success: false,
                message: 'Mohon sertakan password lama dan baru Anda'
            })
        }
        
        const isMatch = await bcrypt.compare(oldPassword, user.password)
        if(!isMatch){
            return res.status(500).send({
                success: false,
                message: 'Kredensial tidak valid'
            })
        }

        const salt = bcrypt.genSaltSync(10)
        const newPasswordHashed = await bcrypt.hash(newPassword, salt)

        user.password = newPasswordHashed
        await user.save()

        res.status(200).send({
            success: true,
            message: "Update password berhasil"
        })
        
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            message: "Error pada API user",
            error
        })
    }
}

const resetPasswordController = async (req, res) => {
    try {
        const {username, newPassword, interest} = req.body
        if(!username || !newPassword || !interest){
            return res.status(500).send({
                success: true,
                message: 'Semua kolom wajib diisi'
            })
        }
        const user = await userModel.findOne({username, interest})
        if(!user){
            return res.status(500).send({
                success: false,
                message: "Pengguna tidak ditemukan"
            })
        }
        console.log('user', user)
        var salt = bcrypt.genSaltSync(10)
        const hashedPassword = await bcrypt.hash(newPassword, salt)
        user.password = hashedPassword
        await user.save()
        res.status(200).send({
            success: true,
            message: 'Reset password berhasil',
            user
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            message: "Error pada API user",
            error
        })
    }
}
const deleteProfileController = async (req, res) => {
    try {

        await userModel.findByIdAndDelete(req.params.id)
        
        return res.status(200).send({
            success: true,
            message: 'Delete pengguna berhasil'
        })
        
        
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            message: "Error pada API user",
            error
        })
    }
}

module.exports = {getUserController,updateUserController, updatePasswordController, resetPasswordController, deleteProfileController}