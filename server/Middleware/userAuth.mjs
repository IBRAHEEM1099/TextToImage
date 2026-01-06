import jwt from "jsonwebtoken"


const userAuth = async (req, res, next) => {
    const { token } = req.headers;
    if (!token) {
        return res.json({ success: false, message: "Not authorized login again.." })
    }
    try {
        const tokenDecode = jwt.verify(token, process.env.JWTSECRET,{expiresIn:'7d'});
        if (tokenDecode.id) {
            req.userId = tokenDecode.id;
        }
        else {
            return res.json({ success: false, message: "Not authorized login again.." })
        }
        next()
    }
    catch (error) {
        console.log("from userAuth", error.message)
        res.json({ success: false, message: error.message })
    }
}
export default userAuth;