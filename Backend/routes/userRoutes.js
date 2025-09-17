const express = require('express');
const { getUser, saveUser, updateUser, deleteUser } = require('../controllers/userController');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { authMiddleware } = require('../middleware/authMiddleware');
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // 1694614832.png
  },
});

const upload = multer({ storage });
router.get('/users',authMiddleware, getUser);
router.post('/users',authMiddleware, upload.single('profile_image'), saveUser);
router.patch('/users/:id',authMiddleware,upload.single('profile_image'), updateUser);
router.delete('/users/:id',authMiddleware, deleteUser);

module.exports = router;