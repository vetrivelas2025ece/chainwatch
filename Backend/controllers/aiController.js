
const Wallet = require("../models/Wallet");
const { askAI } = require("../services/aiAgentService");

const investigate = async (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid prompt"
            });
        }

        if (prompt.length > 4000) {
            return res.status(400).json({
                success: false,
                message: "Prompt must be under 4000 characters"
            });
        }

        // Extract Ethereum addresses from the prompt
        const addresses = [
            ...new Set(
                (prompt.match(/0x[a-fA-F0-9]{40}/g) || [])
                    .map(address => address.toLowerCase())
            )
        ];

        if (addresses.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please include an Ethereum wallet address in your prompt"
            });
        }

        // Retrieve only wallets owned by the logged-in user
        const userWallets = await Wallet.find({
            owner: req.user.userId
        }).select("address");

        const ownedAddresses = new Set(
            userWallets.map(wallet => wallet.address.toLowerCase())
        );

        // Reject the request if even one address is not owned
        const unauthorizedAddresses = addresses.filter(
            address => !ownedAddresses.has(address)
        );

        if (unauthorizedAddresses.length > 0) {
            return res.status(403).json({
                success: false,
                message: "You can only investigate wallets connected to your account."
            });
        }

        // Pass only authorized addresses to the AI service
        const answer = await askAI(
            prompt.trim(),
            addresses
        );

        return res.status(200).json({
            success: true,
            answer
        });

    } catch (error) {
        console.error("AI Investigation Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "AI investigation failed"
        });
    }
};

module.exports = { investigate };
