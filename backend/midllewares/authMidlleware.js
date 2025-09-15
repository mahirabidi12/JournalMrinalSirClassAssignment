import jwt from "jsonwebtoken";
import dotenv from "dotenv";

import User from "../models/userModel.js";

dotenv.config();

async function protect(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    res.status(401).json({ msg: "No token, not authorized" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // console.log(decoded)
    req.user = await User.findById(decoded.id).select("-password");
    // console.log(req.user)
    next();
  } catch (error) {
    return res.status(401).json({ msg: "Not authorized, token invalid" });
  }
}

export default protect;
