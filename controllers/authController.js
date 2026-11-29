const userModel=require("../models/user.js");
const productModel=require("../models/product.js");
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
const cookieParser=require('cookie-parser');
const generateToken=require("../utils/generate-token.js");

/*
    geenerateToken= function generateToken(user){
        return jwt.sign({email:user.email,userid:user._id},"heyheyhey");
    }
*/

module.exports.createUser= async (req,res)=>{

    //before creating the user first we have to check wether the user already exists or not
    let user=await userModel.findOne({email:req.body.email});
    if(user){
        req.flash("error","user already exists!!");
        return res.redirect("/");
    }
    else{
        //create the user

        bcrypt.genSalt(10,(err,salt)=>{
            bcrypt.hash(req.body.password,salt,async(err,hash)=>{

                let user = await userModel.create({
                    fullname:req.body.fullname,
                    email:req.body.email,
                    password:hash
                })

                //create and send a cookie
                let token=generateToken(user);
                res.cookie("token",token);
                req.flash("sucess","user created sucessfully!!!");
                res.redirect("/");
            })

        })
    }
}

module.exports.userLogin=async (req,res)=>{

    /*req={
        email:"aksharaguru123@gmail.com",
        password:"Vallalar999"
    }*/
    
    //if user does not exist then res.send("user does not exist please create an account")
    let user = await userModel.findOne({email:req.body.email});

    if(!user){
        req.flash("error","user does not exist please create an account!!!");
        return res.redirect("/");
    }
    else{
        //verify the password
        bcrypt.compare(req.body.password,user.password,(err,result)=>{
            if(result===true){
                let token=generateToken(user);
                res.cookie("token",token);
                res.redirect("/shop");
            }
            else{
                req.flash("error","you cannot login wrong password!!");
                return res.redirect("/")
            }
        })
    }
}

