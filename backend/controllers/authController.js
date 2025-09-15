import bcrypt from "bcrypt";
import dotenv from "dotenv";

import User from "../models/userModel.js";
import generateToken from "../utils/generateToken.js";

dotenv.config();

export async function signup(req, res) {
  try {
    const { name, email, password } = req.body;
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ msg: "User already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    // console.log(salt);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    const token = await generateToken(newUser._id);

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: true,
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });

    return res
      .status(201)
      .json({ message: "User Created Successfully", newUser });
  } catch (error) {
    return res.status(500).json({ msg: error.message });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid Credentials" });
    }

    const token = await generateToken(user._id);
    // console.log(token)

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: true,
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({ message: "Login Successful", user });
  } catch (error) {}
}
