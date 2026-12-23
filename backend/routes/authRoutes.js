import { Router } from "express";
import { getUserProfile, loginUser, registerUser, googleLogin, updateUserProfile } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/google", googleLogin);
router.get("/profile", protect, getUserProfile);
router.put("/profile",protect,updateUserProfile);

export default router;
