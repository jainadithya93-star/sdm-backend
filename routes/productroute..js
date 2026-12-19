import express from "express";
import { addproducts,getproducts,getsingleitem,deletedelitem,updateitem } from "../controller/productcontroller.js";
const router=express.Router()
router.post("/add",addproducts)
router.get("/ret",getproducts)
router.get("/item/:adi",getsingleitem)
router.delete("/del/:del",deletedelitem)
router.put('/update/:upt',updateitem )

export default router