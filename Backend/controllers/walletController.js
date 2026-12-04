
const Wallet = require("../models/Wallet");
const { getWalletBalance } = require("../services/blockchainService");

// Add a new wallet
exports.addWallet = async (req, res) => {
    try {
        const { address, network, label } = req.body;

        const wallet = await Wallet.create({
            owner: req.user.userId,
            address,
            network,
            label
        });

        res.status(201).json({
            success: true,
            message: "Wallet added successfully",
            data: wallet
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "This wallet address already exists in your account"
            });
        }

        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Get all wallets belonging to the logged-in user
exports.getWallets = async (req, res) => {
    try {
        const wallets = await Wallet.find({
            owner: req.user.userId
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: wallets.length,
            data: wallets
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get a single wallet belonging to the logged-in user
exports.getWalletById = async (req, res) => {
    try {
        const wallet = await Wallet.findOne({
            _id: req.params.id,
            owner: req.user.userId
        });

        if (!wallet) {
            return res.status(404).json({
                success: false,
                message: "Wallet not found"
            });
        }

        res.status(200).json({
            success: true,
            data: wallet
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Delete a wallet belonging to the logged-in user
exports.deleteWallet = async (req, res) => {
    try {
        const wallet = await Wallet.findOneAndDelete({
            _id: req.params.id,
            owner: req.user.userId
        });

        if (!wallet) {
            return res.status(404).json({
                success: false,
                message: "Wallet not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Wallet deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Update a wallet belonging to the logged-in user
exports.updateWallet = async (req, res) => {
    try {
        const { address, network, label, isMonitored } = req.body;

        const wallet = await Wallet.findOneAndUpdate(
            {
                _id: req.params.id,
                owner: req.user.userId
            },
            { address, network, label, isMonitored },
            { new: true, runValidators: true }
        );

        if (!wallet) {
            return res.status(404).json({
                success: false,
                message: "Wallet not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Wallet updated successfully",
            data: wallet
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "This wallet address already exists in your account"
            });
        }

        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Toggle monitoring for an owned wallet
exports.toggleWalletMonitoring = async (req, res) => {
    try {
        const wallet = await Wallet.findOne({
            _id: req.params.id,
            owner: req.user.userId
        });

        if (!wallet) {
            return res.status(404).json({
                success: false,
                message: "Wallet not found"
            });
        }

        wallet.isMonitored = !wallet.isMonitored;
        await wallet.save();

        res.status(200).json({
            success: true,
            message: "Wallet monitoring status updated",
            data: wallet
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Get balance for an owned wallet
const getWalletBalanceById = async (req, res) => {
    try {
        const wallet = await Wallet.findOne({
            _id: req.params.id,
            owner: req.user.userId
        });

        if (!wallet) {
            return res.status(404).json({
                success: false,
                message: "Wallet not found"
            });
        }

        const balance = await getWalletBalance(wallet.address);

        res.status(200).json({
            success: true,
            network: "Ethereum Sepolia",
            address: wallet.address,
            balance,
            currency: "ETH"
        });

    } catch (error) {
        console.error("Wallet balance error:", error.message);

        res.status(500).json({
            success: false,
            message: "Failed to fetch wallet balance"
        });
    }
};

module.exports = {
    addWallet: exports.addWallet,
    getWallets: exports.getWallets,
    getWalletById: exports.getWalletById,
    deleteWallet: exports.deleteWallet,
    updateWallet: exports.updateWallet,
    toggleWalletMonitoring: exports.toggleWalletMonitoring,
    getWalletBalanceById
};
