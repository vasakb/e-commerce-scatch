const express=require('express');
const router=express.Router();
const {createUser}=require("../controllers/authController.js");
const {userLogin}=require("../controllers/authController.js");
const {isLoggedIn}=require("../middlewares/isLoggedIn.js");


/*  userModel=class user{
        constructor(data){
            this.fullname = data.fullname;
            this.email = data.email;
            this.password = data.password;
        }

        save(){}

        static create(){}

        static find(){} etc....
    }
*/


//inorder to use the environment variables present inside the .env file we must give this line
require("dotenv").config()

//so basically,
/* createUser=async(req,res)=>{

    //before creating the user first we have to check wether the user already exists or not
    let user=await userModel.find({email:req.body.email});
    if(user){
        res.send("user already exists!!");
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
                res.send("user created sucessfully!!!");
            })

        })
    }
}*/

router.get("/",(req,res)=>{
    res.render("working fine!!");
})

//creating the user
router.post("/create",createUser /* async (req,res)=>{

    //before creating the user first we have to check wether the user already exists or not
    let user=await userModel.findOne({email:req.body.email});
    if(user){
        res.status(401).send("user already exists!!");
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
                res.send("user created sucessfully!!!");
            })

        })
    }
}*/);


//login
router.post("/login",userLogin);



module.exports=router;