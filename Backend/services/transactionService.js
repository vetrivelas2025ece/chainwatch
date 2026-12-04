
const axios = require("axios");

const getWalletTransactions = async (walletAddress) => {
    if (!/^0x[a-fA-F0-9]{40}$/.test(walletAddress)) {
        throw new Error("Invalid Ethereum wallet address");
    }

    const rpcUrl = process.env.ALCHEMY_SEPOLIA_RPC_URL;

    if (!rpcUrl) {
        throw new Error("Alchemy RPC URL is not configured");
    }

const fetchTransfers = async (direction) => {
    try {
        const response = await axios.post(rpcUrl, {
            jsonrpc: "2.0",
            id: 1,
            method: "alchemy_getAssetTransfers",
            params: [{
                [direction]: walletAddress,
                fromBlock: "0x0",
                toBlock: "latest",
                category: [
                    "external",
                    "internal",
                    "erc20",
                    "erc721",
                    "erc1155"
                ],
                withMetadata: true,
                excludeZeroValue: true,
                maxCount: "0x32",
                order: "desc"
            }]
        });

        if (response.data?.error) {
            throw new Error(response.data.error.message);
        }

        return response.data?.result?.transfers || [];

    } catch (error) {
        console.error(`Alchemy ${direction} transfer error:`, error.message);

        throw new Error(
            `Failed to fetch ${direction === "fromAddress" ? "outgoing" : "incoming"} transfers: ${error.message}`
        );
    }
};
    const [outgoing, incoming] = await Promise.all([
        fetchTransfers("fromAddress"),
        fetchTransfers("toAddress")
    ]);

    // Remove duplicate records and combine both directions.
    const uniqueTransfers = new Map();

    [...outgoing, ...incoming].forEach((transfer) => {
        const key = `${transfer.hash}-${transfer.uniqueId}`;
        uniqueTransfers.set(key, transfer);
    });

    return [...uniqueTransfers.values()].sort(
        (a, b) => Number(BigInt(b.blockNum) - BigInt(a.blockNum))
    );
};

module.exports = { getWalletTransactions };
