import express from "express";
import * as controllers from "../controllers/Controller.js";
import authUser from "../middleware/authMiddleware.js";

const router = express.Router();
router.get("/", controllers.Home);
router.get("/home", controllers.Home);
router.get("/blogs", controllers.Blogs);
router.get("/login", controllers.Login)
router.get("/create", authUser, controllers.New_blog)
router.get("/register", controllers.Register)
router.get("/blog/:id", controllers.Singal_blog)
router.get("/logout", controllers.logout)

// in your server.js or routes file
router.get('/check-cookie', (req, res) => {
    if (req.cookies.userID) {
        res.json({ loggedIn: true });
    } else {
        res.json({ loggedIn: false });
    }
});

export default router;