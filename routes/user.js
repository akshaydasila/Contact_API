import express from "express";
import { userLogin, userRegistration } from "../Controllers/user.js";

const router = express.Router();

// user registration
router.post("/register", userRegistration);

// user login
router.post("/login", userLogin)


export default router;