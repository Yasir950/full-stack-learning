const express = require('express');
const router = express.Router();
const { getVehicles, saveVehicle, getStatus, changeStatus, handleTracking } = require('../controllers/vehicleController');
const { authMiddleware } = require('../middleware/authMiddleware');
const multer = require("multer");
const upload = multer(); 
router.get('/status',authMiddleware, getStatus);
router.post('/status/:id',authMiddleware, upload.none(), changeStatus);
router.get('/vehicles',authMiddleware, getVehicles);
router.post('/vehicles',authMiddleware, saveVehicle);
router.get('/vehicles/track/:vin',authMiddleware, handleTracking);

module.exports = router;