const Invoice = require('../models/invoiceModels');
const handleError = require('../utils/errorHandlers');
const getInvoices = async (req, res)=>{
    try {
           const invoices = await Invoice.find();
    res.status(201).json(invoices);
    } catch (error) {
        handleError(error, res);
    }
 
}

const saveInvoice = async (req, res)=>{
    console.log(req.body)
    try {

       const invoice = new Invoice(req.body);
    const invoiceExists = await Invoice.findOne({company:req.body.company});
    if(invoiceExists){
        return res.status(400).json({message:"Invoice with this Number already exists"})
    }

    const savedInvoice =await invoice.save();
    res.status(201).json(savedInvoice);   
    } catch (error) {
        handleError(error, res)
    }
}
module.exports = {getInvoices, saveInvoice}