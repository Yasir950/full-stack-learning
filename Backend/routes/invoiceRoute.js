const express = require('express');
const router = express.Router();
const {getInvoices, saveInvoice} = require('../controllers/invoiceController');
const { authMiddleware } = require('../middleware/authMiddleware');

router.get('/get-invoices',authMiddleware, getInvoices);
router.post('/save-invoices',authMiddleware, saveInvoice);

module.exports = router;