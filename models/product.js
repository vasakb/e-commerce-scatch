
const mongoose=require('mongoose');

const productSchema= new mongoose.Schema({
    name:String,
    image:String,
    box1image:String,
    box2image:String,
    box3image:String,
    box4image:String,
    price:Number,
    discount:{
        type:Number,
        default:0
    },
    bgcolor:String,
    panelcolor:String,
    textcolor:String
})

module.exports=mongoose.model("product",productSchema);

/* a product class will get created 

    class product{
        name:String,
        image:String,
        price:Number,
        discount:Number,
        bgcolor:String,
        panelcolor:String,
        textcolor:String
    }

    in Mong-db "products" collection will get created!!

    module.exports will export the product (class/model) to the app.js file
    
*/