const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, 'Username wajib diisi']
    },
    email: {
        type: String,
        required: [true, 'Email wajib diisi'],
        unique: true
    },
    password: {
        type: String,
        required: [true, 'Password wajib diisi']
    },
    address: {
        type: Array,
    },
    phone: {
        type:String,
        required: [true, 'No telepon  wajib  diisi']
    },
    usertype: {
        type:String,
        required: [true, 'Tipe pengguna  wajib  diisi'], 
        default: 'client',
        enum: ['client','admin', 'vendor', 'driver']
    },
    profile: {
        type: String, 
        default: "https://cdn.pixabay.com/photo/2020/07/01/12/58/icon-5359553_640.png",
    }, 
    interest: {
        type: String, 
        required: [true, 'Ketertarikan wajib  diisi'], 
    }
}, {timestamp: true})

module.exports = mongoose.model('User', userSchema)