const express = require('express')

const authMiddleware = require('../middlewares/authMiddleware')
const { route } = require('./testRoutes')
const { createResturantController, getAllRestaurantController, getRestaurantByIdController, deleteRestaurantController } = require('../controllers/restaurantController')

const router = express.Router()

router.post('/restaurants/create', authMiddleware, createResturantController)
router.get('/restaurants', getAllRestaurantController)
router.get('/restaurants/:id', getRestaurantByIdController)
router.delete('/restaurants/:id', authMiddleware, deleteRestaurantController)

module.exports = router