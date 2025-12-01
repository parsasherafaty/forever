import mongoose from "mongoose";

export default async function ConnectDb(){

    mongoose.connection.on("connected" , ()=>{
        console.log("Db connected");
    })
    await mongoose.connect(`${process.env.MONGODB_URI}/forever`);
}