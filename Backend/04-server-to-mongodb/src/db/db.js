const mongoose = require("mongoose")

async function connectDB(){
    await mongoose.connect("mongodb+srv://yt:HQjSSzUnLIvjPUGE@backend.dzzss6q.mongodb.net/backend")

    console.log("Connected to DB")
}

module.exports= connectDB

