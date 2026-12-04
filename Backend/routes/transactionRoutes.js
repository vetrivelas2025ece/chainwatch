
const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    getTransactions
} = require("../controllers/transactionController");

// All transaction routes require authentication
router.use(protect);

router.get("/:address", getTransactions);

module.exports = router;
