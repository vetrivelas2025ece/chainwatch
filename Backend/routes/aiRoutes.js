
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const { investigate } = require("../controllers/aiController");

const validateRequest = require("../middleware/validateRequest");

const {
    aiInvestigationValidator
} = require("../validators/aiValidators");

// All AI routes require authentication
router.use(protect);

router.post(
    "/investigate",
    aiInvestigationValidator,
    validateRequest,
    investigate
);
module.exports = router;
