import path from 'path';
import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import connectDb from './db/connectDb.js';
import authRoutes from './routes/authRoute.js';
import messageRoutes from './routes/messageRoute.js';
import userRoutes from './routes/userRoute.js';

import { app, server } from './socket/socket.js';
dotenv.config();
const __dirname = path.resolve();
const PORT = process.env.PORT || 8000 

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/users", userRoutes);

// Serve static build
app.use(express.static(path.join(__dirname, "Frontend", "dist")));

// Any non-API route -> serve index.html
app.get(/^(?!\/api).*/, (req, res) => {
  res.sendFile(path.join(__dirname, "Frontend", "dist", "index.html"));
});

server.listen(PORT, () => {
    connectDb()
    console.log(`Server Running on port: ${PORT}`);
})