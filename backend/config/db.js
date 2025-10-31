import mongoose from "mongoose";


export const  connectDB = async ()=>{
     try {
         const con = await mongoose.connect(process.env.MONGO_URI);
         console.log("mongodb is connected")
     } catch (error) {
        console.log(`the problem in mongodb connections: ${error}`);
     }
}