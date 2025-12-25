import jwt from "jsonwebtoken";
import { User } from "../Models/User.js";

export const isAuthenticated = async (req, res, next) => {
  const token = req.header("Auth");
  //   console.log("Token in middleware:", token);

  if (!token) {
    return res.json({ message: "No token, authorization denied" });
  }
  const decoded = jwt.verify(token, process.env.JWT);
  const id = decoded.userID;

  let user = await User.findById(id);

  if (!user) {
    return res.json({ message: "User not found, authorization denied" });
  }

  req.user = user;
  next();
};
