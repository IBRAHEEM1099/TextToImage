import mongoose from "mongoose"
import {config } from "dotenv"

config()

const ConnectDB = async ()=>{
    try {
        await mongoose.connect(process.env.MONGODB_URL,
            {
                dbName:"AIImage",
            }
        ) 
        console.log("Mongodb connected successfully...")
    } catch (error) {
        console.log("Error Connecting to MongoDb",error)
        process.exit(1)
    }
}

export default ConnectDB