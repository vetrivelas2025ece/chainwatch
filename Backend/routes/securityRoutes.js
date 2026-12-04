
const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    getSecurityAlerts
} = require("../controllers/securityController");

// All security routes require authentication
router.use(protect);

router.get("/:address", getSecurityAlerts);

module.exports = router;
