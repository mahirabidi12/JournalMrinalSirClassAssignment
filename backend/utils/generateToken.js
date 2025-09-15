import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

async function generateToken(id) {
  try {
    const token = await jwt.sign({ id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });
    return token;
  } catch (error) {
    throw new Error(`Error in generateToken ${error.message}`);
  }
}

export default generateToken;