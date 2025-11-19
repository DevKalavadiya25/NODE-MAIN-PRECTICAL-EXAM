import express from "express";
import { 
  homePage, 
  dashboard, 
  registerPage, 
  registerUser, 
  loginPage, 
  loginUser 
} from "../controllers/userscontrollers.js";

const router = express.Router();

// GET pages
router.get("/", homePage);
router.get("/dashboard", dashboard);
router.get("/register", registerPage);
router.get("/login", loginPage);

// POST actions
router.post("/new_registration", registerUser);   // <<< FIXED
router.post("/login_user", loginUser);            // <<< FIXED

export default router;
