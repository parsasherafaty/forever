import { userModel } from "../models/userModel.js";

const addToCart = async (req,res)=>{
    try {
        const {userId , itemId , size} = req.body;
        const user = await userModel.findById(userId);
        let cartData = await user.cartData;

        if(cartData[itemId]){
            if(cartData[itemId][size]){
                cartData[itemId][size] += 1;
            }else{
                cartData[itemId][size] = 1;
            }
        }else{
            cartData[itemId] = {};
            cartData[itemId][size] = 1;
        }

        await userModel.findByIdAndUpdate(userId , {cartData});

        res.json({success : true , message : "Cart added"});
    } catch (error) {
        console.log(error);
        res.json({success : false , message : error.message});
    }
}

const updateCart = async (req,res)=>{
    try {
        const {userId , itemId , size , quantity} = req.body;
        const user = await userModel.findById(userId);
        let cartData = await user.cartData;

        cartData[itemId][size] = quantity;

        await userModel.findByIdAndUpdate(userId , {cartData});

        res.json({success : false , message : "Cart updated"}); 
    } catch (error) {
        console.log(error)
    }
}

const getUserCart = async (req,res)=>{
    try {
        const {userId} = req.body;
        const user = await userModel.findById(userId);
        let cartData = await user.cartData;

        res.json({success : true , cartData});
    } catch (error) {
        console.log(error)
    }
}

export {addToCart , updateCart , getUserCart}