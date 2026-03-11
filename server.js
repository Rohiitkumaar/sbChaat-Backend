import express from "express"
import connectDB from "./config/db.js"
import cors from "cors"
import dotenv from "dotenv";
import userRoutes from "./routes/userRoutes.js"
import orderRoutes from "./routes/orderRoutes.js"

dotenv.config()



const app = express()

connectDB()

app.use(cors())
app.use(express.json());
app.use("/api/users", userRoutes);
app.use("/api/orders", orderRoutes);

app.get("/", (req, res) => {
  res.send("Backend is running.")
})

app.listen(5000, () => {
  console.log("Server running on  port no 5000");
})
