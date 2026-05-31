import express from "express";
import { generatePass } from "../controller/generate.controller.js";
import { verifyPass } from "../controller/verifypass.controller.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.send("User route is working");
});
router.post("/generate",generatePass)
router.post("/verify-pass", verifyPass);



export default router;
