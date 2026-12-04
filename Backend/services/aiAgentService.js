
const { GoogleGenAI, Type } = require("@google/genai");

const { getWalletBalance } = require("./blockchainService");
const { getWalletTransactions } = require("./transactionService");
const { analyzeWalletSecurity } = require("./securityService");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

// --------------------------------------
// GEMINI FUNCTION TOOLS
// --------------------------------------

const tools = [
    {
        functionDeclarations: [
            {
                name: "get_wallet_balance",
                description:
                    "Get the current ETH balance of an Ethereum wallet on Sepolia.",
                parameters: {
                    type: Type.OBJECT,
                    properties: {
                        walletAddress: {
                            type: Type.STRING,
                            description: "The Ethereum wallet address"
                        }
                    },
                    required: ["walletAddress"]
                }
            },
            {
                name: "get_wallet_transactions",
                description:
                    "Fetch recent incoming and outgoing transactions for an Ethereum wallet on Sepolia.",
                parameters: {
                    type: Type.OBJECT,
                    properties: {
                        walletAddress: {
                            type: Type.STRING,
                            description: "The Ethereum wallet address to investigate"
                        }
                    },
                    required: ["walletAddress"]
                }
            },
            {
                name: "analyze_wallet_security",
                description:
                    "Analyze an Ethereum wallet's recent Sepolia transactions for large ETH transfers and repeated interactions.",
                parameters: {
                    type: Type.OBJECT,
                    properties: {
                        walletAddress: {
                            type: Type.STRING,
                            description: "The Ethereum wallet address to analyze"
                        }
                    },
                    required: ["walletAddress"]
                }
            }
        ]
    }
];

// --------------------------------------
// TOOL EXECUTION ENGINE
// --------------------------------------

const executeTool = async (name, args, allowedWalletAddresses) => {
    console.log("AI TOOL EXECUTED:", name);

    // Validate the wallet address before executing any tool
    const walletAddress = args?.walletAddress;

    if (
        typeof walletAddress !== "string" ||
        !/^0x[a-fA-F0-9]{40}$/.test(walletAddress)
    ) {
        throw new Error("Invalid Ethereum wallet address");
    }

    const normalizedAddress = walletAddress.toLowerCase();

    if (!allowedWalletAddresses.includes(normalizedAddress)) {
        throw new Error(
            "Access denied: This wallet is not authorized."
        );
    }

    if (name === "get_wallet_balance") {
        return await getWalletBalance(walletAddress);
    }

    if (name === "get_wallet_transactions") {
        const transactions = await getWalletTransactions(walletAddress);

        const recentTransactions = transactions.slice(0, 20);

        return {
            totalFetched: transactions.length,
            returned: recentTransactions.length,
            transactions: recentTransactions.map((tx) => ({
                hash: tx.hash,
                from: tx.from,
                to: tx.to,
                value: tx.value,
                asset: tx.asset,
                category: tx.category,
                blockNum: tx.blockNum,
                timestamp: tx.metadata?.blockTimestamp || null
            }))
        };
    }

    if (name === "analyze_wallet_security") {
        return await analyzeWalletSecurity(walletAddress);
    }

    throw new Error(`Unknown tool: ${name}`);
};

// --------------------------------------
// CHAINWATCH AI
// --------------------------------------

const askAI = async (prompt, allowedWalletAddresses) => {
    if (!process.env.GEMINI_API_KEY) {
        throw new Error("Gemini API key is not configured");
    }

    if (
        !Array.isArray(allowedWalletAddresses) ||
        allowedWalletAddresses.length === 0
    ) {
        throw new Error("No authorized wallets provided");
    }

    const normalizedAllowedAddresses = allowedWalletAddresses.map(
        address => address.toLowerCase()
    );

    const chat = ai.chats.create({
        model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",

        config: {
            systemInstruction: `
You are ChainWatch AI, a Web3 security investigation assistant.

NETWORK:
- All blockchain data retrieved by your tools is from Ethereum Sepolia testnet.
- Never describe Sepolia data as Ethereum mainnet data.

AVAILABLE TOOLS:
1. get_wallet_balance
2. get_wallet_transactions
3. analyze_wallet_security

USER REQUEST HANDLING:
- Always inspect the user's prompt for an Ethereum wallet address.
- If a valid wallet address is provided, use that exact address for the requested investigation tools.
- Never ask the user to provide an address that is already present in their prompt.
- If the user requests a balance check, call get_wallet_balance.
- If the user requests transaction history, call get_wallet_transactions.
- If the user requests security analysis, call analyze_wallet_security.
- If the user requests a combined investigation, call all three relevant tools.
- If no wallet address is provided, ask the user for one before attempting the investigation.
- Do not invent or assume a wallet address.

AUTHORIZATION:
- Only investigate wallet addresses authorized by the application.
- Never attempt to investigate another wallet.
- Never bypass authorization checks.

EVIDENCE RULES:
- Use actual tool results as the source of blockchain evidence.
- Never invent wallet balances, transaction counts, addresses, hashes, token names, timestamps or alert counts.
- Never invent security alerts.
- When reporting a security alert, use the exact alert returned by analyze_wallet_security.
- Preserve the actual severity, type, counterparty and transaction hash when available.
- If a field is missing from the tool result, say that it is unavailable.
- Do not claim that a tool was executed unless it was actually called.
- If a tool fails, clearly report the failure instead of guessing.

SECURITY RULES:
- A large transfer is an indicator, not proof of fraud.
- Repeated interactions do not prove malicious behavior.
- Never label an address malicious without reliable supporting evidence.
- Distinguish automated rule-based findings from AI interpretation.

REPORTING:
- Clearly explain what data was retrieved.
- State how many transactions the security tool actually analyzed.
- State how many alerts the security tool actually returned.
- Explain each alert using its returned evidence.
- Clearly mention when no alerts were found.

Your goal is to produce accurate, evidence-based Web3 security investigations.
`,
            tools
        }
    });

    let response = await chat.sendMessage({
        message: prompt
    });

    for (let i = 0; i < 5; i++) {
        const functionCalls = response.functionCalls || [];

        if (functionCalls.length === 0) {
            return response.text || "No response generated.";
        }

        const functionResponses = [];

        for (const call of functionCalls) {
            try {
                const result = await executeTool(
                    call.name,
                    call.args,
                    normalizedAllowedAddresses
                );

                functionResponses.push({
                    name: call.name,
                    response: {
                        success: true,
                        result
                    }
                });

            } catch (error) {
                console.error(
                    "AI TOOL ERROR:",
                    call.name,
                    error.message
                );

                functionResponses.push({
                    name: call.name,
                    response: {
                        success: false,
                        error: error.message
                    }
                });
            }
        }

        response = await chat.sendMessage({
            message: functionResponses.map((item) => ({
                functionResponse: item
            }))
        });
    }

    throw new Error("Maximum tool execution steps reached");
};

module.exports = { askAI };
