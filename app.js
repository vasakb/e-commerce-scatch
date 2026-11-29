require('dotenv').config();
const express=require('express');
const app=express();
const jwt=require('jsonwebtoken');
const bcrypt=require('bcrypt');
const cookieParser = require('cookie-parser');
const path=require("path");
const expressSession=require('express-session');
const flash=require('connect-flash');

const userModel=require('./models/user.js');
const productModel=require('./models/product.js');
const ownerModel=require("./models/owner-model.js");

const ownersRouter=require("./routes/ownersRouter.js");
const productsRouter=require("./routes/productsRouter.js");
const usersRouter=require("./routes/usersRouter.js");
const indexRouter=require('./routes/indexRouter.js');

/*indexRouter={
    routes: [
        {
            method: "GET",
            path: "/",
            handler: (req, res) => {
                res.render("index");
            }
        }
    ]
}*/


//require mongoose.connection
const db=require('./config/mongoose-connection.js');

app.set("view engine","ejs");

//middlewares
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));
app.use(cookieParser());

app.use(
    expressSession({
        resave:false,
        saveUninitialized:false,
        secret:process.env.EXPRESS_SESSION_SECRET
    })
)
app.use(flash());

//routers
app.use("/owners",ownersRouter);
//whenever the url strats with /owners-->remove /owners and go to ownersRouter.js
app.use("/products",productsRouter);
//whenever the url strats with /products-->remove /products and go to productsRouter.js
app.use("/users",usersRouter);
app.use("/",indexRouter); 
//whenever a request starts with /users-->remove the (/users) and-->send the request to usersRouter




app.listen(5000,()=>{
    console.log("the server is waiting fo requests on port 5000!!!");
})



