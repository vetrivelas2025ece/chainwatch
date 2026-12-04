const { body } = require("express-validator");

const aiInvestigationValidator = [
    body("prompt")
        .isString()
        .withMessage("Prompt must be a string")
        .trim()
        .notEmpty()
        .withMessage("Prompt cannot be empty")
        .isLength({ max: 4000 })
        .withMessage("Prompt must be under 4000 characters")
];

module.exports = { aiInvestigationValidator };