import express from "express";
import mongoose from "mongoose";
import userRouter from "./Routes/user.js";
import contactRouter from "./Routes/contact.js";
import { config } from "dotenv";

const app = express();

//Correct JSON parser
app.use(express.json());

// .evn setup
config({ path: ".env" });

// Home route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to the Home Page" });
});

//User router
app.use("/api/user", userRouter);

//contact router
app.use("/api/contact", contactRouter);

mongoose
  .connect(process.env.MONGO_URL, { dbName: "NodeJs_Mastery_course" })
  .then(() => console.log("MongoDB Connected"))
  .catch(console.error);

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
