
const axios = require("axios");

const getSepoliaProvider = async () => {
    const rpcUrl = process.env.ALCHEMY_SEPOLIA_RPC_URL;

    if (!rpcUrl) {
        throw new Error("Alchemy Sepolia RPC URL is missing");
    }

    const response = await axios.post(rpcUrl, {
        jsonrpc: "2.0",
        method: "eth_chainId",
        params: [],
        id: 1
    });

    if (response.data.result !== "0xaa36a7") {
        throw new Error("Connected to the wrong blockchain network");
    }

    return response.data;
};


const getWalletBalance = async (walletAddress) => {
    const rpcUrl = process.env.ALCHEMY_SEPOLIA_RPC_URL;

    if (!rpcUrl) {
        throw new Error("Alchemy RPC URL is missing");
    }

    if (!/^0x[a-fA-F0-9]{40}$/.test(walletAddress)) {
        throw new Error("Invalid Ethereum wallet address");
    }

    const response = await axios.post(rpcUrl, {
        jsonrpc: "2.0",
        method: "eth_getBalance",
        params: [walletAddress, "latest"],
        id: 2
    });

    if (response.data.error) {
        throw new Error(response.data.error.message);
    }

    const balanceInWei = BigInt(response.data.result);
const balanceInEth = (Number(balanceInWei) / 1e18).toFixed(6);

return balanceInEth;
};




module.exports = {
    getSepoliaProvider,
    getWalletBalance
};