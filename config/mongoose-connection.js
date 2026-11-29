const mongoose=require('mongoose');
require('dotenv').config();
const autoSeedDatabase = require('../utils/seed.js');

const sanitizeMongoUri = (uri) => {
    if (!uri) return "";
    let clean = uri.trim();
    if ((clean.startsWith('"') && clean.endsWith('"')) || (clean.startsWith("'") && clean.endsWith("'"))) {
        clean = clean.slice(1, -1).trim();
    }
    return clean;
};

const rawUri = process.env.MONGO_URI;
const mongoUri = sanitizeMongoUri(rawUri) || 'mongodb://127.0.0.1:27017/scatch';

let dbState = {
    status: "connecting",
    lastError: null,
    target: mongoUri.includes("mongodb+srv") ? "Atlas" : "Local"
};

mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 15000 })
.then(async ()=>{
    console.log("connected to database successfully!");
    dbState.status = "connected";
    dbState.lastError = null;
    await autoSeedDatabase();
})
.catch((err)=>{
    console.log("Atlas connection failed, falling back to local MongoDB:", err.message);
    dbState.status = "failed";
    dbState.lastError = err.message;

    // Only try local fallback if not already on local
    if (mongoUri !== 'mongodb://127.0.0.1:27017/scatch') {
        mongoose.connect('mongodb://127.0.0.1:27017/scatch', { serverSelectionTimeoutMS: 3000 })
        .then(async () => {
            console.log("connected to local database (scatch) successfully!");
            dbState.status = "connected_local";
            await autoSeedDatabase();
        })
        .catch((localErr) => {
            console.log("local database error:", localErr.message);
        });
    }
});

mongoose.connection.getDbState = () => dbState;
module.exports = mongoose.connection;