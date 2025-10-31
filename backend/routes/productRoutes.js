import express from "express";

import productModel from '../models/productModel.js';
import mongoose from "mongoose";
const router = express.Router();

router.get("/products", async function (req, res) {
  try {
    const AllProducts = await productModel.find();
    if (!AllProducts || AllProducts.length === 0) {
      return res.send("There are no products");
    }
    res.send(AllProducts);
  } catch (error) {
    console.log(error);
    res.status(500).send("Internal Server Error");
  }
});

router.delete("/products/:id", async function (req, res) {
  const { id } = req.params;
  try {
    await productModel.findByIdAndDelete({_id:id});
    res.send("prodct is  delleted ");
  } catch (error) {
    console.log(error);
  }
});
router.put("/products/:id", async function (req, res) {
  try {
    const { id } = req.params;
    const product = req.body;
    const updateProduct = await productModel.findOneAndUpdate(
      { _id: id },
      product,
      { new: true }
    );
    res.send(updateProduct);
  } catch (error) {
    console.log(error);
  }
});

router.post("/products", async function (req, res) {
  try {
    const { name, price, image } = req.body;
    if (!name || !image || !price) {
      return res.send("please provide all fields");
    }

    const newProduct = await productModel.create({
      name,
      price,
      image,
    });

    res.send(newProduct);
  } catch (error) {
    console.log("the error is", error);
    res.status(500).send("Internal Server Error");
  }
});
export default router;
