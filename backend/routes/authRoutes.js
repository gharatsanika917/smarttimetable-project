import express from "express";
import { login, register } from "../controllers/authController.js";

const router = express.Router();

// Register route
router.post("/register", register);

// Login route
router.post("/login", login);

// THIS LINE IS IMPORTANT:
export default router;
