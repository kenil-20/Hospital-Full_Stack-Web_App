import express from "express";
import { getAllMessages, sendMessage } from "../conroller/MessageController.js";
import { isAdminAuthenticated } from "../middlewares/Auth.js";

const router = express.Router();

router.post("/send", sendMessage);
router.get("/getall", isAdminAuthenticated, getAllMessages);

export default router;
