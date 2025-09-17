const mongoose =  require('mongoose');

const itemsSchema = mongoose.Schema({
     item_name: { type: String, required: true },
  price: { type: Number, required: true, default: 0 },
  discount: { type: Number, default: 0 },
  total: { type: Number, required: true, default: 0 }
});

const invoiceSchema = mongoose.Schema({
     issue_date: { type: Date},
    due_date: { type: Date, required: true },
    from: { type: String},
    company: { type: String, required: true },
    description: { type: String },
    subtotal: { type: Number, required: true, default: 0 },
    total: { type: Number, required: true, default: 0 },
    vehicle: { type: mongoose.Schema.Types.ObjectId, ref: "Vehicle" }, // relation to Vehicle model
    items: [itemsSchema]
},
  { timestamps: true });

  module.exports = mongoose.model('invoice', invoiceSchema);