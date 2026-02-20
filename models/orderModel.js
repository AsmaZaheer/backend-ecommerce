const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: Number, required: true },
    address: { type: String, required: true },

    paymentMethod:{type:String },
    totalAmount: { type: Number, required: true },
    orderStatus:{ type:String, default:"Pending"},

});

module.exports = mongoose.model('Order', orderSchema);

  