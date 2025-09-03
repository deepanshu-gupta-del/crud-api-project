const express = require("express");
const mongoose = require("mongoose");
const Product = require("./models/product.model");
const productRoute = require("./routes/product.route.js");
const app = express();

// creating a middleware - globally listens
// to HTTP requests that have headers of 'Content-Type':'application/json'
// and it parses the json object recevied in this HTTP post request into JS object, and passes it to req.body, since it has to be a JS object to be passed on to .create method
app.use(express.json());

// routes
app.use("/api/products", productRoute);

app.get("/", (req, res) => {
  res.send("hello world");
});

// fetching all the products
// app.get("/api/products", async (req, res) => {
//   try {
//     const products = await Product.find({});
//     res.status(200).json(products);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// fetching a single product
// app.get("/api/product/:id", async (req, res) => {
//   try {
//     const { id } = req.params;
//     const product = await Product.findById(id);
//     res.status(200).json(product);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// creating/adding a product
// app.post("/api/products", async (req, res) => {
//   try {
//     const product = await Product.create(req.body);
//     res.status(201).json(product);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// updating a product
// app.put("/api/product/:id", async (req, res) => {
//   try {
//     const { id } = req.params;
//     await Product.findByIdAndUpdate(id, req.body);
//     // above code returns the original product that needed to be changed
//     // to fetch and check if the product upated successfully BELOW
//     const updatedProduct = await Product.findById(id);
//     res.status(200).json(updatedProduct);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// deleting a product
// app.delete("/api/product/:id", async (req, res) => {
//   try {
//     const { id } = req.params;
//     await Product.findByIdAndDelete(id);
//     res.status(200).json({ message: "Product has been deleted" });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

mongoose
  .connect(
    "mongodb+srv://deepanshudart_db_user:RZrovmP5gmW74Z4M@cluster1.pkkkrhu.mongodb.net/crud-api?retryWrites=true&w=majority&appName=Cluster1"
  )
  .then(() => {
    console.log("Connected to the database");
    app.listen(3000, () => console.log("Server is running on port 3000"));
  })
  .catch(() => {
    console.log("Connection failed");
  });
