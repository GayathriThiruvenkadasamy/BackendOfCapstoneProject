const mongoose = require('mongoose')

const connectDb = async() => {
    try{
        console.log("Mongo URL =", process.env.mongoosUrl);
        const conn = await mongoose.connect(process.env.mongoosUrl);
        
        console.log("Mongo URL =", process.env.mongoosUrl);
        console.log(`DB Connected: ${conn.connection.host}`)

    }catch(error){
        console.error(`Mongo DB Connection Error:${error.message}`)
        process.exit(1)
    }
}

module.exports = connectDb;