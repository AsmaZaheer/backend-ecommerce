//checkout
const Order = require('../models/orderModel');

const checkout = async(req,res)=>{
    try{
const{name,phone,address,paymentMethod,totalAmount,orderStatus}=req.body;
if (!name || !phone || !address) {
            return res.status(400).json({ message: 'Please add all fields' });
           }
           const checkout=await Order.create(req.body);
           res.status(200).json({
            success:true,
            message:"Order placed successfully"
           });
    }catch(error){
        console.log("failed to placeorder");
    }
};

module.exports = { checkout };
