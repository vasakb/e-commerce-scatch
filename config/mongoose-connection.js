const mongoose=require('mongoose');
require('dotenv').config();
const autoSeedDatabase = require('../utils/seed.js');

const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/scatch';

mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 4000 })
.then(async ()=>{
    console.log("connected to database successfully!");
    await autoSeedDatabase();
})
.catch((err)=>{
    console.log("Atlas connection failed (IP not whitelisted), falling back to local MongoDB:", err.message);
    mongoose.connect('mongodb://127.0.0.1:27017/scatch')
    .then(async () => {
        console.log("connected to local database (scatch) successfully!");
        await autoSeedDatabase();
    })
    .catch((localErr) => {
        console.log("local database error:", localErr.message);
    });
});

module.exports=mongoose.connection;