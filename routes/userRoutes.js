const express = require('express')
const {getUserController, updateUserController, resetPasswordController, deleteProfileController, updatePasswordController} = require('../controllers/userController')
const authMiddleware = require('../middlewares/authMiddleware')

const router = express.Router()

router.get('/user', authMiddleware, getUserController)
router.put('/user', authMiddleware, updateUserController)
router.post('/reset-password', authMiddleware, resetPasswordController)
router.patch('/update-password', authMiddleware, updatePasswordController)
router.delete('/delete/:id', authMiddleware, deleteProfileController)

module.exports = router