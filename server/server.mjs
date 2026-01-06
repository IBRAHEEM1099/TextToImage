import express from "express"
import cors from "cors"
import "dotenv/config"
import ConnectDB from "./config/mongodb.mjs";
import userRouter from "./routes/userRoutes.mjs";
import imageRouter from "./routes/imageRoutes.mjs";

console.log(process.env.CLIPDROP)
const PORT = process.env.PORT || 4000; 
const app = express();
app.use(express.json())
app.use(cors())

await ConnectDB()

app.use('/api/user',userRouter)

app.use('/api/image',imageRouter)


app.listen(PORT,()=>{
    console.log(`Server started on port ${PORT}...`)
})