const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const validateRequest = require("../middleware/validateRequest");
const { addWalletValidator } = require("../validators/walletValidators");
const {
    addWallet,
    getWallets,
    getWalletById,
    deleteWallet,
    updateWallet,
    toggleWalletMonitoring,
    getWalletBalanceById
} = require("../controllers/walletController");

// All wallet routes require a valid JWT
router.use(protect);

router.post(
    "/",
    addWalletValidator,
    validateRequest,
    addWallet
);
router.get("/", getWallets);

router.patch("/:id/monitor", toggleWalletMonitoring);

router.get("/:id/balance", getWalletBalanceById);

router.get("/:id", getWalletById);

router.delete("/:id", deleteWallet);

router.put("/:id", updateWallet);

module.exports = router;