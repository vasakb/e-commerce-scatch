const express=require('express');
const router=express.Router();
const mongoose=require('mongoose');
const {isLoggedIn}=require('../middlewares/isLoggedIn.js');
const productModel=require('../models/product.js');
const userModel=require('../models/user.js');


/*router={
    routes:[]
} 
    after requests it will look like this 
    router = {
    routes: [
        {
            method: "GET",
            path: "/",
            handler: (req, res) => {
                res.render("index");
            }
        }
    ]
    
*/

router.get("/db-status", async (req, res) => {
    let outboundIp = "unknown";
    try {
        const ipRes = await fetch("https://api.ipify.org?format=json").then(r => r.json());
        outboundIp = ipRes.ip;
    } catch (e) {
        outboundIp = e.message;
    }

    const state = mongoose.connection.readyState;
    const dbState = mongoose.connection.getDbState ? mongoose.connection.getDbState() : {};

    let productCount = 0;
    if (state === 1) {
        try {
            productCount = await productModel.countDocuments();
        } catch (e) {
            productCount = -1;
        }
    }

    res.json({
        readyState: state, // 1 = connected, 0 = disconnected
        outboundIp: outboundIp,
        target: dbState.target || "unknown",
        dbStatus: dbState.status || "unknown",
        lastError: dbState.lastError || null,
        dbName: mongoose.connection.name || null,
        productCount: productCount
    });
});

router.get("/",(req,res)=>{

    /*req={
        method:GET,
        headers:{---},
        body:{},
        url:"/",
        session:{
            flash:{
                error:["user does not exist"],
                sucess:["user created sucessfully"]
            }
        }
    }*/
    
    const error=req.flash("error");
    const sucess=req.flash("sucess");
    res.render("index.ejs",{error:error,sucess:sucess});


});

//account page or login page
router.get("/account",(req,res)=>{
    /*req={
        method:GET,
        headers:{----},
        url:"/account",
        body:{}
    }*/
    res.render("account.ejs")
})


router.get("/shop",isLoggedIn,async(req,res)=>{

    /*req={
        method:"GET",
        headers:{----},
        body:{},
        params:{},
        userinfo:{
            email:"anusri@gmail.com",
            userid:3749234903ndks...
        },
        session:{
            flash:{
                sucess:["Added to acrt Sucessfully"]
            }
        }
    }*/
    
    const sucess=req.flash("sucess");
    const products=await productModel.find();
    res.render("shop.ejs", { products: products, sucess: sucess });
    
})

router.get("/addtocart/:productid",isLoggedIn,async(req,res)=>{
    /*req={
        method:GET,
        url:"/addtocart/79234o4dkjkcmldv",
        body:{},
        params:{
            productid:79234o4dkjkcmldv
        },
        userinfo:{
            email:"anusri@gmail.com",
            userid:3749234903ndks...
        }
    }*/

    //  find the logged in user and add the productid to the users cart
    const user=await userModel.findOne({email:req.userinfo.email});
    user.cart.push({product:req.params.productid,quantity:1});
    await user.save();

    req.flash("sucess","Added to cart sucessfully!!");
    res.redirect("/shop");
})


router.get("/cart",isLoggedIn,async(req,res)=>{

    /*req={
        method:GET,
        headers:{---},
        url:"/cart",
        body:{},
        params:{},
        userinfo:{
            email:"anusri@gmail.com",
            userid:4828ofhksdbkc...
        }
    }*/

    //find the loggedin user
    const user=await userModel.findOne({email:req.userinfo.email}).populate("cart.product");
    
    console.log(user.cart);

    //price calculation:-

    let sum_amt_without_discount=0;
    let sum_amt_with_discount=0;


    user.cart.forEach((item)=>{
        
        let amt_without_discount=item.product.price*item.quantity;
        let amt_with_discount=amt_without_discount*(item.product.discount/100);

        sum_amt_without_discount=sum_amt_without_discount+amt_without_discount;
        sum_amt_with_discount=sum_amt_with_discount+amt_with_discount;
    })

    let subtotal=sum_amt_without_discount-sum_amt_with_discount;
    let Total_amount=subtotal+20+0;

    //now sum_amt_without_discount , sum_amt_with_discount and Total_amount should be sent to cart.ejs
    res.render("cart.ejs",{user:user,sum_amt_without_discount:sum_amt_without_discount,sum_amt_with_discount:sum_amt_with_discount,Total_amount:Total_amount});

})

router.get("/contact",isLoggedIn,(req,res)=>{
    res.render("contact.ejs");
})

router.get("/increasequantity/:prodid",isLoggedIn,async(req,res)=>{

    /*req={
        method:GET,
        headers:{-----},
        body:{},
        userinfo:{
            email:"anusri@gmail.com",
            userid:3749234903ndks...
        },
        params:{
            prodid:6a741d770d509ddd44034a47
        }
        
    */ 
    
    const user=await userModel.findOne({email:req.userinfo.email}).populate("cart.product");

    //find the product with the help of product-id 
    const required_product=await productModel.findOne({_id:req.params.prodid});

    /*suppose required_product={
        name:"zaara bag",
        price:12000
        etc...
    }*/

    user.cart.forEach((item)=>{
        if(item.product.name===required_product.name){
            item.quantity++;
        }
    })
    await user.save();
    
    res.redirect("/cart");
    
})

router.get("/decreasequantity/:prodid",isLoggedIn,async(req,res)=>{

    /*req={
        method:GET,
        headers:{-----},
        body:{},
        userinfo:{
            email:"anusri@gmail.com",
            userid:3749234903ndks...
        },
        params:{
            prodid:6a741d770d509ddd44034a47
        }
        
    */ 
    
    const user=await userModel.findOne({email:req.userinfo.email}).populate("cart.product");

    //find the product with the help of product-id 
    const required_product=await productModel.findOne({_id:req.params.prodid});

    /*suppose required_product={
        name:"zaara bag",
        price:12000
        etc...
    }*/

    user.cart.forEach((item)=>{
        if(item.product.name===required_product.name){
            item.quantity--;
        }
    })
    await user.save();
    
    res.redirect("/cart");
    
})

router.get("/productdetails/:productid",isLoggedIn,async(req,res)=>{
    /*req={
    method:GET,
    headers:{---},
    url:"/productsdetails",
    body:{},
    params:{
        productid:"6a741d770d509ddd44034a47"
    }
    }*/

    let product=await productModel.findOne({_id:req.params.productid});

    /* lets suppose 
    
    product={
        name:"zaara bag",
        price:1200,
        image: 'fd5e9a943a2d863731fba195.jpeg',
        box1image: '3ea548c19604dd8028714ab3.jpeg',
        box2image: '6063b02f9446ffd1024c7932.png',
        box3image: '36217fb593df4ee2490b93c4.png',
        box4image: 'dc3b4d3d8ace917670b51f31.png',
        discount:12,
        etc...
        
    }*/

    res.render("productdetails.ejs",{product:product});

})

router.get("/allproducts",isLoggedIn,async(req,res)=>{
    /*req={

        method:GET,
        url:"/allproducts",
        headers:{},
        body:{},

    }*/ 

    const allproducts=await productModel.find()
    res.render("All_Products.ejs",{allproducts:allproducts});
})

router.get("/discountedproducts",isLoggedIn,async(req,res)=>{
    /*req={
        method:GET,
        url:"/discountedproducts",
        body:{},
        headers:{....}
    }*/

    let discounted_products=[];
    let products=await productModel.find();

    products.forEach((prod)=>{
        if(prod.discount){
            discounted_products.push(prod);
        }
    })

    res.render("discountedproducts.ejs",{discounted_products:discounted_products});
})


router.get("/sortproducts",isLoggedIn,async(req,res)=>{

    /*req={
        method:GET,
        headers:{----},
        url:"/sortproducts?sort=low-high",
        body:{},
        userinfo:{
            email:"aksharaguru123@gmail.com",
            userid:"38ynce48..."
        }
        query:{
            sort:"low-high"
        }
    }*/

    let sort=req.query.sort; 

    // 1 means assending order
    // -1 means descending order

    let sorted_products
    if(sort==="low-high"){
        sorted_products=await productModel.find().sort({price:1})
    }
    else if(sort==="high-low"){
        sorted_products=await productModel.find().sort({price:-1});
    }
    else if(sort==="Newest"){
        sorted_products=await productModel.find().sort({price:-1});
    }
    else{
        sorted_products=await productModel.find();
    }

    const sucess=req.flash("sucess")
    
    res.render("shop.ejs",{
        products:sorted_products,
        sucess:sucess
    });

})


router.get("/searchproduct",isLoggedIn,async(req,res)=>{
    /*req={
        method:GET,
        headers:{----},
        url:"/searchproduct?search=mantasha",
        body:{},
        query:{
            search:"mantasha"
        }
    }*/

    const searched_word=req.query.search; 

    let allproducts=await productModel.find();
    const products_tobe_displayed=[];
    
    allproducts.forEach((product)=>{
        if(product.name.toLowerCase().includes(searched_word.toLowerCase())){
            products_tobe_displayed.push(product);
        }
    })

    const sucess=req.flash("sucess"); //sucess=[]

    res.render("shop.ejs",{
        products:products_tobe_displayed,
        sucess:sucess
    })
})

router.get("/logout",(req,res)=>{
    res.cookie("token","");
    res.redirect("/");
})


module.exports=router; //router will be exported to all the other files

