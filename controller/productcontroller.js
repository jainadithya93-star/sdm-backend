import student from "../models/student.js";
import products from "../models/products.js";
import res from "express/lib/response.js";
export const addproducts=async(req,res)=>{
    try{
        const {pname,pprice,pimage}=req.body;
        const newsProducts= await  products.create({
    pname:pname,
    pprice:pprice,
    pimage:pimage
})
res.json({message:"Message added",
    sucess:true})
    }catch(error){
        console.log(error)
        res.json({message:"Message error",
        sucess:false})
    }
}
export const getproducts=async(req,res)=>{
    try{
        const product=await products.find()
        res.json({message:"data retrived",sucess:true,data:product})

    }catch(error){
         console.log(error)
        res.json({message:"data not retrived",
        sucess:false
    })

    }
}
//retriev all data

export  const getsingleitem=async(req,res)=>{
    try{
        const prodid=req.params.adi;
        const proddata=await products.findById(prodid)
        res.json({
            message:"I put data",
            sucess:true,
            data:proddata


        })

    }catch(error){
         console.log(error)
        res.json({
            message:"I don't put data",
            sucess:false
        })

    }
}

//delete
export const deletedelitem=async(req,res)=>{
    try{
        const prodid=req.params.del;
        const delitem=await products.findByIdAndDelete(prodid)
        res.json({
            message:'data deleted',
            sucess:true,
            data:delitem
        })

    }catch(error){
        console.log(error)
        res.json({
            message:'data not deleted',
            sucess:false
        })

    }
}
//update
export const updateitem=async(req,res)=>{
    try{
        const prodid=req.params.upt;
        const {pname,pprice,pimage}=req.body;
        const upitem=await products.findByIdAndUpdate(prodid,{pname:pname,pprice:pprice,pimage:pimage},{new:true})
        res.json({
            message:'data updated',
            sucess:true,
            data:upitem
        })
        

    }catch(error){
        console.log(error)
        res.json({
            message:'data not updated',
            sucess:false
        })

    }
}