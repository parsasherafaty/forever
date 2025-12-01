import express from "express"
import {placeOrder , userOrders , updateOrderStatus , allOrders , placeOrderRazorpay , placeOrderStripe} from "../controllers/orderController.js"
import adminAuth from "../middlware/aminAuth.js";
import authUser from "../middlware/auth.js";

const orderRouter = express.Router();

// for admin
orderRouter.post("/list" , adminAuth , allOrders);
orderRouter.post("/status" , adminAuth , updateOrderStatus)

// payment
orderRouter.post("/place" , authUser , placeOrder);
orderRouter.post("/stripe" , authUser , placeOrderStripe);
orderRouter.post("/razorpay" , authUser , placeOrderRazorpay);

orderRouter.post("/user-orders" , authUser , userOrders);

export default orderRouter