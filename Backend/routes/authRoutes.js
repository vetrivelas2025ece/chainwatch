const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authLimiter = require("../middleware/authLimiter");
const validateRequest = require("../middleware/validateRequest");

const {
    registerValidator,
    loginValidator
} = require("../validators/authValidators");

const {
    register,
    login,
    getMe,
    logout
} = require("../controllers/authController");

router.post(
    "/register",
    authLimiter,
    registerValidator,
    validateRequest,
    register
);

router.post(
    "/login",
    authLimiter,
    loginValidator,
    validateRequest,
    login
);
router.get("/me", protect, getMe);
router.post("/logout", logout);

module.exports = router;