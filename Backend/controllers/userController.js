import { userModel } from "../models/userModel.js";
import validator from "validator"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"


function createToken(id){
    return jwt.sign({id} , process.env.JWT_SECRET)
}


const userLogin = async (req,res)=>{
    try {
        const {email , password} = req.body;
        let user = await userModel.findOne({email})
        if(!user){
            return res.json({success : false , messsage : "user doesn't exist"});
        }
        const isMatch = await bcrypt.compare(password , user.password);
        if(isMatch){
            let token = createToken(user._id);
            res.json({success : true , token})
        }else{
            res.json({success : false , message : "password is not valid"});
        }
    } catch (error) {
        console.log(error);
        res.json({success : false , massage : error.massage})
    }
}


const userRegister = async (req,res)=>{
    try {
        const {name , email , password} = req.body; 
        let existingUser = await userModel.findOne({email})
        if(existingUser){
            return res.json({success : false , massage : "user already exists"});
        }
        if(!validator.isEmail(email)){
            return res.json({success : false , massage : "please enter valid email"});
        }
        if(password.length < 8){
            return res.json({success : false , massage : "please enter valid password (at least 8 character)"});
        }
        // hashing user password
        let salt = await bcrypt.genSalt(10);
        let pCode = await bcrypt.hash(password , salt);
        const newUser = new userModel({
            name,
            email,
            password : pCode
        })
        const user = await newUser.save();
        const token = createToken(user._id);
        res.json({success : true , token});
    } catch (error) {
        console.log(error);
        res.json({success : false , massage : error.massage})
    }
}

const adminLogin = async (req,res)=>{
    try {
        const {Email , Password} = req.body;

        if(Email === process.env.ADMIN_EMAIL && Password === process.env.ADMIN_PASSWORD){
            const token = jwt.sign(Email + Password , process.env.JWT_SECRET);
            res.json({success : true , token})
        }else{
            res.json({success : false , message : "invalid email or password"})
        }
    } catch (error) {
        console.log(error);
        res.json({success : false , message : error.message})
    }
}


export {userLogin,userRegister,adminLogin}