import mongoose from "mongoose";

const productShema = new mongoose.Schema({
    name : {type : String , required : true},
    description : {type : String , required : true},
    price : {type : Number , required : true},
    image : {type : Array , required : true},
    category : {type : String , required : true},
    subCategory : {type : String , required : true},
    sizes : {type : Array , required : true},
    bestSeller : {type : Boolean},
    date : {type : Number , required : true}

})

export const productModel = mongoose.models.product || mongoose.model("product" , productShema) // mongoose.models.product thats means if model product exits use it otherwise ...