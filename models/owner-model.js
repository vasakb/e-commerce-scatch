const mongoose=require('mongoose');

const ownerSchema= new mongoose.Schema({
    fullname:String,
    email:String,
    password:String,
    products:{
        type:Array,
        default:[]
    },
    picture:String,
    gstno:Number
})

module.exports=mongoose.model("owner",ownerSchema);