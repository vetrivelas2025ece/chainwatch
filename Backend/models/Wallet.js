const mongoose = require("mongoose");

const walletSchema = new mongoose.Schema(
    {
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        address: {
            type: String,
            required: true,
            trim: true,
            match: [
                /^0x[a-fA-F0-9]{40}$/,
                "Please enter a valid Ethereum wallet address"
            ]
        },

        network: {
            type: String,
            default: "Ethereum"
        },

        label: {
            type: String,
            default: "My Wallet"
        },

        isMonitored: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

// Same user cannot add the same address twice.
// Different users can monitor the same address.
walletSchema.index(
    { owner: 1, address: 1 },
    { unique: true }
);

const Wallet = mongoose.model("Wallet", walletSchema);

module.exports = Wallet;