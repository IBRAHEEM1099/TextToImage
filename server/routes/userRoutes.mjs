import express from "express"
import { registerUser, loginUser, userCredit
    // paymentRazorPay, verifyRazorPay 
} from "../controllers/userControllers.mjs";
import userAuth from "../Middleware/userAuth.mjs";

const userRouter = express.Router()


userRouter.post('/register', registerUser)
userRouter.post('/login', loginUser)
userRouter.get('/credits', userAuth, userCredit)
// userRouter.post('/pay-razor', userAuth, paymentRazorPay)
// userRouter.post('/verify-razor',verifyRazorPay)

export default userRouter;