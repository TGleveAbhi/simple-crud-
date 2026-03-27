import dotenv from "dotenv";

import express from "express";
import cors from "cors";
import userRoutes from "./routes/userRoutes.js";

const app = express();
dotenv.config();
app.use(express.json());
// app.use(cors());
app.use(cors({ origin: process.env.CLIENT_URL }));

app.use("/api/users", userRoutes);

export default app;
