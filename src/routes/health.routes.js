import express from "express";

const router = express.Router();

console.log("health routerr called")
router.get("/health", (req, res)=>{
    res.json({
        status:"ok",
        message: "API is healthy and running via feature branch 🚀"
    });
});

export default router;