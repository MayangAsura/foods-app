const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const adminMiddleware = require('../middlewares/adminMiddleware');

const router = express.Router()

router.post("/place-order", authMiddleware, placeOrderController);

router. post("/orders/:id", adminMiddleware, authMiddleware, orderStatusController);

module. exports = router;