import express from "express"
import "dotenv/config"
import userAuth from "../Middleware/userAuth.mjs";
import { imageGenrate } from "../controllers/ImageController.mjs"

const imageRouter  = express.Router();

imageRouter.post('/generate-image', userAuth ,imageGenrate)


export default imageRouter;