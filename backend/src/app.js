import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import { connectToSocket } from "./controllers/socketManager.js";
import cors from "cors";
import userRoutes from "./routes/users.routes.js";

const app = express();
const server = createServer(app);
const io = connectToSocket(server);

app.set("port", process.env.PORT || 8000);
app.use(cors());
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));

app.use("/api/v1/users", userRoutes);

app.get("/", (req, res) => {
    res.send("Server is running! 🚀");
});

const start = async () => {
    // FIX 1: Removed app.set("mongo_user") — it did nothing (no value passed)
    // FIX 2: Removed the stray ">" at the end of the MongoDB connection string
    const connectionDb = await mongoose.connect(
        "mongodb+srv://krishna:6SrAyGrjgYzzTJam@cluster0.may1qsz.mongodb.net/?appName=Cluster0"
    );

    console.log(`MONGO Connected DB Host: ${connectionDb.connection.host}`);
    server.listen(app.get("port"), () => {
        console.log(`LISTENING ON PORT ${app.get("port")}`);
    });
};

start();