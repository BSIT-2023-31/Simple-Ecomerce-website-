import mongoose  from "mongoose";

const productShema = new mongoose.Schema({
     name:String,
     price: Number,
     image: String,
},{timeseries:true});


const productModel = mongoose.model('product', productShema);

export default productModel;