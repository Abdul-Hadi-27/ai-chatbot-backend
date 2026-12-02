const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");

async function authMiddleware(req, res, next) {

  try {
      const token = req.cookies?.token;

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user=await userModel.findById(decoded.userId).select("-password").lean()
    if(!user){
        return res.status(401).json({
            message:"Unauthorized"
        })
    }
    req.user=user

    next();
  } catch (error) {
     return res.status(401).json({
      message: "Unauthorized",
    });
  }
}

module.exports=authMiddleware