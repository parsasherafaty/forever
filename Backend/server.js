import express from "express"
import cors from "cors"
import "dotenv/config"
import ConnectDb from "./config/Mongodb.js";
import connectCloudinary from "./config/Cloudinary.js";
import userRouter from "./routes/userRoute.js";
import { productRouter } from "./routes/productRoute.js";
import cartRouter from "./routes/cartRouter.js";
import orderRouter from "./routes/orderRoute.js";

// app config
const app = express();
const port = process.env.PORT;
ConnectDb();
connectCloudinary()


// middlwares
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({extended : false}))

// api
app.use("/api/user" , userRouter);
app.use("/api/products" , productRouter);
app.use("/api/cart" , cartRouter);
app.use("/api/orders" , orderRouter)


app.listen(port , ()=>{
    console.log(`server is running on port : ${port}`);
})


