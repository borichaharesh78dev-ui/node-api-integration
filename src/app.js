import express from "express";
import healthRoutes from "./routes/health.routes.js";
import postRoutes from "./routes/post.routes.js";

const app = express();

app.use(express.json());

// app.get("/", (req, res)=>{
//     res.json({"message":"Node API is running"});
// });

app.use("/api", healthRoutes);
app.use("/api", postRoutes)

export default app;