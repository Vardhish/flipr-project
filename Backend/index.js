import api from "./routes/api.js";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();   // this reads .env file

const app = express();
app.use(cors());
app.use(express.json());

// connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("DB Connected"))
.catch((err) => console.log("DB Error:", err));

app.get("/", (req, res) => {
  res.send("Flipr Backend Running");
});

app.use("/api", api);
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
