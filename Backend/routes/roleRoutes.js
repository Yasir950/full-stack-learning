const express = require('express');
const { getPermissions, getRoles, saveRoles, updateRole, deleteRole } = require('../controllers/roleController');
const { authMiddleware } = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/permissions', authMiddleware, getPermissions);
router.get('/roles', authMiddleware, getRoles);
router.post('/roles', authMiddleware, saveRoles);
router.patch('/roles/:id', authMiddleware, updateRole);
router.delete('/roles/:id', authMiddleware, deleteRole);
module.exports = router;