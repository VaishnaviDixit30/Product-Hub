import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js"; // ✅ use named import
import path from "path";
import cors from "cors";

import mongoose from "mongoose";

import productRoutes from "./routes/product.route.js";
import userRoutes from "./routes/user.route.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const __dirname = path.resolve();
app.use(
  cors({
    origin: "http://localhost:5173", // your frontend URL
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use(express.json()); //middleware allows us  to accept json data in req.body

app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes); //for user

// listen:create an http server with port-5000
//listen - 2 paraameters - port number, callback function
app.listen(PORT, () => {
  connectDB();
  console.log("Server started at http://localhost:" + PORT);
});
