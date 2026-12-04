
const Wallet = require("../models/Wallet");
const { getWalletTransactions } = require("../services/transactionService");

const getTransactions = async (req, res) => {
    try {
        const { address } = req.params;

        // Verify that this wallet belongs to the logged-in user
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

        // Fetch transactions only after ownership verification
        const transactions = await getWalletTransactions(wallet.address);

        return res.status(200).json({
            success: true,
            count: transactions.length,
            data: transactions
        });

    } catch (error) {
        console.error("Transaction fetch error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch transactions"
        });
    }
};

module.exports = { getTransactions };
