import express from "express"
import connectDB from "./config/db.js"
import cors from "cors"
import dotenv from "dotenv";
import userRoutes from "./routes/userRoutes.js"
import orderRoutes from "./routes/orderRoutes.js"
import adminRoutes from "./routes/adminRoutes.js"
import foodRouter from "./routes/foodRoutes.js";
import forgetPasswordRouter from "./routes/forgetPasswordRouter.js";
import { Server } from "socket.io";
import http from "http"

dotenv.config()

const app = express()

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  }
});

global.io = io;

io.on("connection", (socket) => {
  console.log("Admin/user connected:", socket.id);
})

// io.on("connection", (socket) => {
//   console.log("Connected:", socket.id);

//   socket.on("disconnect", () => {
//     console.log("Disconnected:", socket.id);
//   });
// });



connectDB()

app.use(cors())
app.use(express.json());
app.use("/api/users", userRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/foodItem", foodRouter);
app.use("/api/", forgetPasswordRouter);


app.get("/", (req, res) => {
  res.send("Backend is running.")
})

// app.listen(5000, () => {
  //   console.log("Server running on  port no 5000");
  // })
  
  server.listen(5000, () => {
    console.log("Server running on port 5000");
  });