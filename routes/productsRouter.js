const express=require('express');
const router=express.Router();
const productModel=require("../models/product.js")
const ownerModel=require("../models/owner-model.js")
const upload=require('../config/multer-config.js');

router.get("/",(req,res)=>{
    res.send("working fine!!");
})


//creating product 
router.post("/createProduct",upload.fields([
    { name: "image", maxCount: 1 },
    { name: "box1image", maxCount: 1 },
    { name: "box2image", maxCount: 1 },
    { name: "box3image", maxCount: 1 },
    { name: "box4image", maxCount: 1 }
]),async(req,res)=>{

    /*req={

        method:post,
        headers:{----},
        url:/createProduct,
        body:{
            name: zaara,
            price:1600,
            dicount19,
            bgcolor:---,
            panelcolor:----,
            textcolor:---
        }
        files = {   image: [
        {
            filename: "main-image.jpg",
            ...
        }
    ],

    "box1image": [
        {
            filename: "box1.jpg",
            ...
        }
    ],

    "box2image": [
        {
            filename: "box2.jpg",
            ...
        }
    ],

    "box3image": [
        {
            filename: "box3.jpg",
            ...
        }
    ],

    "box4image": [
        {
            filename: "box4.jpg",
            ...
        }
    ]
    }*/
    
        try{
            let product=await productModel.create({
                image:req.files.image[0].filename,
                box1image:req.files.box1image[0].filename,
                box2image:req.files.box2image[0].filename,
                box3image:req.files.box3image[0].filename,
                box4image:req.files.box4image[0].filename,
                name:req.body.name,
                price:req.body.price,
                discount:req.body.discount,
                bgcolor:req.body.bgcolor,
                panelcolor:req.body.panelcolor,
                textcolor:req.body.textcolor,
            })

            //after creating a procuct the store the product-id inside the products array of owners document 
            let owner=await ownerModel.findOne();
            owner.products.push(product._id);
            owner.save();

            req.flash("sucess","product created sucessfully!!!");
            res.redirect("/owners/admin");
        }
        catch(err){
            res.send(err.message);
        }

})

module.exports=router;