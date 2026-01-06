import userModel from "../model/userModels.mjs"
import FormData from "form-data"
import axios from "axios";
import "dotenv/config"


export const imageGenrate = async (req,res)=>{
try {
    const {prompt} = req.body
    const userId = req.userId
    const user = await userModel.findById(userId)

    if(!user || !prompt){
        return res.json({success:false,message:"missing details"})
    }

    if(user.creditBalance === 0 || user.creditBalance < 0){
        return res.json({success:false,message:"No credit balance",creditBalance: user.creditBalance})
    }

    const formData = new FormData()
    formData.append('prompt',prompt)

   const {data} = await axios.post('https://clipdrop-api.co/text-to-image/v1',formData,{
         headers: {
    'x-api-key': process.env.CLIPDROP,
  },
  responseType: 'arraybuffer'
    })

    const base64Image = Buffer.from(data,'binary').toString('base64')
    const resultImage = `data:image/png;base64,${base64Image}`

    const newCreditBalance = user.creditBalance - 1;
    await userModel.findByIdAndUpdate(user._id,{creditBalance: newCreditBalance})

    res.json({success:true,message:"Image Generated",creditBalance: newCreditBalance,resultImage})

} catch (error) {
    console.log("Error:imageGenerate:",error)
    res.json({success:false, message:"Error generating image.."})
}
}