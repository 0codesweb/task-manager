import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res
        .status(400)
        .json({ success: false, message: "All fields are required!" });

    const correctedEmail = email.trim().toLowerCase();

    const user = await User.findOne({ email: correctedEmail });

    if (user)
      return res
        .status(409)
        .json({ success: false, message: "User already exists!" });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await User.create({
      name,
      email: correctedEmail,
      password: hashedPassword,
    });

    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    res
      .status(201)
      .json({ success: true, message: "User created successfully!", token });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res
        .status(400)
        .json({ success: false, message: "Email and Password are required!" });

    const correctedEmail = email.trim().toLowerCase();

    const user = await User.findOne({ email: correctedEmail });
    if (!user)
      return res
        .status(404)
        .json({ success: false, message: "User does not exist!" });

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect)
      return res
        .status(401)
        .json({ success: false, message: "Incorrect password!" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(200).json({
      success: true,
      message: "User login successful!",
      token,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
