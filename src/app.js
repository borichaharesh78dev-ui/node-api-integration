import express from "express";
import healthRoutes from "./routes/health.routes.js";

const app = express();

app.use(express.json());

// app.get("/", (req, res)=>{
//     res.json({"message":"Node API is running"});
// });

app.use("/api", healthRoutes)

export default app;