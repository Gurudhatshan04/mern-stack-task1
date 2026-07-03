const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());
mongoose.connect("mongodb://127.0.0.1:27017/mernTask")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const ProductSchema = new mongoose.Schema({
  name: String,
  price: Number
});
const Product = mongoose.model("Product", ProductSchema);
app.get("/seed", async (req, res) => {
  await Product.deleteMany();

  await Product.insertMany([
    { name: "Laptop", price: 55000 },
    { name: "Phone", price: 20000 },
    { name: "Keyboard", price: 1500 }
  ]);

  res.send("Sample Data Inserted");
});

app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});