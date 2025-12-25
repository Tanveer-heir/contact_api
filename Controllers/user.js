import { User } from "../Models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  const { name, email, password } = req.body;
  if (name == "" || email == "" || password == "")
    return res.json({ message: "All fields are required" });

  let user = await User.findOne({ email });
  if (user)
    return res.json({
      message: "User already exists with this email",
      success: false,
    });

  const hashedPassword = await bcrypt.hash(password, 10);

  user = await User.create({ name, email, password: hashedPassword });
  return res.json({
    message: "User registered successfully",
    success: true,
    user,
  });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  if (email == "" || password == "")
    return res.json({ message: "All fields are required", success: false });

  const user = await User.findOne({ email });
  if (!user) return res.json({ message: "User not found", success: false });

  const validPassword = await bcrypt.compare(password, user.password);
  if (!validPassword)
    return res
      .status(400)
      .json({ message: "Invalid password", success: false });

  const token = jwt.sign({ userID: user._id }, process.env.JWT, {
    expiresIn: "1d",
  });

  return res.json({
    message: `Welcome ${user.name}, Login successful`,
    token,
    success: true,
    user,
  });
};
