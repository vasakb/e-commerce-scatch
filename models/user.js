const mongoose=require('mongoose');

const userSchema= new mongoose.Schema({
    fullname:String,
    email:String,
    password:String,
    cart:[{
        product:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"product"
        },
        quantity:{
            type:Number,
            default:1
        }
    }],
    isadmin:Boolean,
    order:{
        type:Array,
        default:[]
    },
    contact:Number
})

module.exports=mongoose.model("user",userSchema);

/* so basicall a user class will get created 

    class user{
        constructor(data){
            this.fullname = data.fullname;
            this.email = data.email;
            this.password = data.password;
        }

        save(){}

        static create(){}

        static find(){} etc....
    }

    this user class will be exported to all the other files

    in Mogo-DB a "users" collection will get created
*/
