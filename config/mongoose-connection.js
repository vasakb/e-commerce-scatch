const mongoose=require('mongoose');
require('dotenv').config();

const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/scatch';

mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 4000 })
.then(()=>{
    console.log("connected to database successfully!");
})
.catch((err)=>{
    console.log("Atlas connection failed (IP not whitelisted), falling back to local MongoDB:", err.message);
    mongoose.connect('mongodb://127.0.0.1:27017/scatch')
    .then(() => {
        console.log("connected to local database (scatch) successfully!");
    })
    .catch((localErr) => {
        console.log("local database error:", localErr.message);
    });
});

module.exports=mongoose.connection;