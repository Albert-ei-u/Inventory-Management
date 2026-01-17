import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import Product from "./models/Product.js"
import Purchase from "./models/Purchase.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000


app.use(cors());
app.use(express.json());

//mongodb connection
mongoose
        .connect(process.env.MONGO_URI)
        .then(()=>console.log("MongoDb conected"))
        .catch((err)=>console.error(err));

app.get("/api/stock", (req, res)=>{
    res.json({message:"Invetory api is running"});
});

// sample product 
app.get("/test-product", async (req, res) => {
  try {
    const product = new Product({
      name: "Apple",
      purchasePrice: 100,
      stock: 50
    });
    await product.save();
    res.json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

//purchases api(stock in)
app.post("/api/purchases", async (req, res)=>{
    try{
        const {productId, quantity, purchasePrice} = req.body;
        
        if (!productId || !quantity || !purchasePrice){
            res.status(400).json({error: "All fields are required"});
        }

        //Find product
        const product = await Product.findById(productId);
        if (!product){
            res.status(404).json({error: "Product not found"});
        }

        //create purchase records
        const purchase = new Purchase({
            product: productId,
            quantity,
            purchasePrice
        });
        await purchase.save();
        
        //stock update
      product.stock+=quantity;
      await product.save();
       
      res.json({message: "Purchase recorded and the stock updated", purchase});
    }
    catch(err){
      res.status(500).json({error: err.message})
    }
});

//Sales API (stock out)
app.post("api/stock", async (req, res)=>{
  
})

app.listen(PORT, ()=> console.log(`The invertory server is running on port ${PORT}`));