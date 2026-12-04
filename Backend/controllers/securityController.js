
const Wallet = require("../models/Wallet");
const { analyzeWalletSecurity } = require("../services/securityService");

const getSecurityAlerts = async (req, res) => {
    try {
        const { address } = req.params;

        // Verify wallet ownership
        const wallet = await Wallet.findOne({
            address: address.toLowerCase(),
            owner: req.user.userId
        });

        if (!wallet) {
            return res.status(404).json({
                success: false,
                message: "Wallet not found or access denied"
            });
        }

        // Run security analysis only for the owner's wallet
        const result = await analyzeWalletSecurity(wallet.address);

        return res.status(200).json({
            success: true,
            data: result
        });

    } catch (error) {
        console.error("Security analysis error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Security analysis failed"
        });
    }
};

module.exports = { getSecurityAlerts };
