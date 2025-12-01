import express from "express"
import {listProduct,getProductDetail,addProduct,removeProduct} from "../controllers/productController.js"
import { upload } from "../middlware/multer.js";
import adminAuth from "../middlware/aminAuth.js";


export const productRouter = express.Router()

productRouter.post("/add" , adminAuth , upload.fields([{name : "image1" , maxCount : 1} , {name : "image2" , maxCount : 1} , {name : "image3" , maxCount : 1} , {name : "image4" , maxCount : 1}]) , addProduct);
productRouter.post("/remove" , adminAuth , removeProduct);
productRouter.post("/product-detail" , getProductDetail);
productRouter.get("/products-list" , listProduct);