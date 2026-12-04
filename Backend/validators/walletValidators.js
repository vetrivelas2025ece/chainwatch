const { body } = require("express-validator");

const addWalletValidator = [
    body("address")
        .trim()
        .matches(/^0x[a-fA-F0-9]{40}$/)
        .withMessage("Please provide a valid Ethereum wallet address"),

    body("network")
        .optional()
        .trim()
        .isLength({ max: 30 })
        .withMessage("Network name must be under 30 characters"),

    body("label")
        .optional()
        .trim()
        .isLength({ min: 1, max: 50 })
        .withMessage("Wallet label must be between 1 and 50 characters")
];

module.exports = { addWalletValidator };