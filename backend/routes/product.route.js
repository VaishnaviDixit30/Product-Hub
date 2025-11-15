import express from "express";
import { createProduct, getProducts, updateProduct,deleteProduct } from "../controllers/product.controller.js";

const router = express.Router();


// API:
router.get("/getallproducts", getProducts);
router.post("/", createProduct);
router.put("/:id",updateProduct);
router.delete("/:id",deleteProduct);

export default router;
