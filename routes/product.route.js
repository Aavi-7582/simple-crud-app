import { addProduct, getProducts, getProductwithId,editProductwithId,deleteProductwithId } from "../controllers/product.controller.js"
import express from "express"
import Product from "../models/product.model.js"
const router=express.Router()

//get all products
router.get('/',getProducts)

//get specific product with given id
router.get('/:id',getProductwithId )

//add new product
router.post('/',addProduct)

//edit existing product with given id
router.put('/:id',editProductwithId )

//delete product with given id
router.delete('/:id',deleteProductwithId)


export {router};