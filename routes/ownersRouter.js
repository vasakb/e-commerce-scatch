const express=require('express');
const router=express.Router();
const ownerModel=require('../models/owner-model.js'); //why two dots(doubt)??
const bcrypt=require('bcrypt');
const cookieParser=require('cookie-parser');
const productModel=require('../models/product.js');

router.use(cookieParser());

router.get("/",(req,res)=>{
    res.send("working fine!!");
})

//syntax for creating an environment variable directly in memory
//export NODE_ENV="development" put this in terminal!!!

//the create route should work only when the NODE_ENV = development

//OWNER CREATION 

if(process.env.NODE_ENV==="development"){

    router.post("/create",async(req,res)=>{
        //before creating the owner we must check wether there is more than one owner or not

        let owners=await ownerModel.find();
    
        if(owners.length>0){
            res.send("cannot have more than 1 owner!!!")
        }
        else{
            //create the owner

            bcrypt.genSalt(10,(err,salt)=>{
                bcrypt.hash(req.body.password,salt,async(err,hash)=>{

                    let owner = await ownerModel.create({
                        fullname:req.body.fullname,
                        email:req.body.email,
                        password:hash,
                        gstno:req.body.gstno
                    })
                    res.send(owner);
                })
        
                
            })
        }
    })
}

router.get("/admin",(req,res)=>{
    /*req={
        method:GET,
        headers:{----},
        url:"/admin",
        body:{},
        params:{},
        session:{
            flash{
                sucess:["product created sucessfulle!!"]
            }
        }
    */ 
    const sucess=req.flash("sucess")
    //sucess="product created sucessfully!!"
    res.render("createProducts.ejs",{sucess:sucess});
    res.render("createProducts");
})


module.exports=router;