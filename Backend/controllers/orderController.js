import orderModel from "../models/orderModel.js";
import {userModel} from "../models/userModel.js";


const placeOrder = async (req,res)=>{
    try {
        const {userId , items , amount , address} = req.body;

        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod : "COD",        // COD means cash on delivery
            payment : false,
            date : Date.now()
        }

        const newOrder = new orderModel(orderData);
        await newOrder.save();

        await userModel.findByIdAndUpdate(userId , {cartData : {}});

        res.json({success : true , message : "Order placed"});
    } catch (error) {
        console.log(error);
        res.json({success : false , message : error.message});
    }
}

const placeOrderStripe = async (req,res)=>{

}

const placeOrderRazorpay = async (req,res)=>{

}

// for admin panel
const allOrders = async (req,res)=>{
    try {
        const orders = await orderModel.find({});
        res.json({success : true , orders})
    } catch (error) {
        console.log(error);
        res.json({success : false , message : error.message});
    }
}

const userOrders = async (req,res)=>{
    try {
        const {userId} = req.body;
        const orders = await userModel.find({userId});
        res.json({success : true , orders})
    } catch (error) {
        console.log(error);
        res.json({success : false , message : error.message});
    }
}


const updateOrderStatus = async (req,res)=>{
    try {
        const {orderId , status} = req.body;
        await orderModel.findByIdAndUpdate(orderId , {status});
        res.json({success : true , message : "Status updated"})
    } catch (error) {
        console.log(error);
        res.json({success : false , message : error.message});
    }
}


export {placeOrder , userOrders , updateOrderStatus , allOrders , placeOrderRazorpay , placeOrderStripe}