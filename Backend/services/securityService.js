
const { getWalletTransactions } = require("./transactionService");

const LARGE_TRANSFER_THRESHOLD = 1;
const REPEATED_TRANSFER_THRESHOLD = 5;
const MAX_EVIDENCE_PER_ALERT = 3;

const ZERO_ADDRESS = "0x0000000000000000000000000000000000000000";

const analyzeWalletSecurity = async (walletAddress) => {
    const transactions = await getWalletTransactions(walletAddress);
    const alerts = [];

    const normalizedWallet = walletAddress.toLowerCase();

    // Rule 1: Large ETH transfers
    transactions.forEach((tx) => {
        const value = Number(tx.value);

        if (
            tx.category === "external" &&
            tx.asset === "ETH" &&
            Number.isFinite(value) &&
            value >= LARGE_TRANSFER_THRESHOLD
        ) {
            const isOutgoing =
                tx.from?.toLowerCase() === normalizedWallet;

            alerts.push({
                type: "LARGE_TRANSFER",
                severity: "HIGH",
                title: "Large ETH Transfer Detected",
                description: `${value} ETH ${
                    isOutgoing ? "sent from" : "received by"
                } the monitored wallet.`,
                hash: tx.hash,
                from: tx.from,
                to: tx.to,
                value,
                timestamp: tx.metadata?.blockTimestamp || null
            });
        }
    });

    // Rule 2: Repeated interactions
    const addressGroups = {};

    transactions.forEach((tx) => {
        const isOutgoing =
            tx.from?.toLowerCase() === normalizedWallet;

        const counterparty = isOutgoing ? tx.to : tx.from;

        if (
            !counterparty ||
            !/^0x[a-fA-F0-9]{40}$/.test(counterparty)
        ) {
            return;
        }

        const address = counterparty.toLowerCase();

        // Ignore self-interactions and zero-address mint/burn events.
        if (
            address === normalizedWallet ||
            address === ZERO_ADDRESS
        ) {
            return;
        }

        if (!addressGroups[address]) {
            addressGroups[address] = {
                address: counterparty,
                transactionHashes: new Set(),
                incomingHashes: new Set(),
                outgoingHashes: new Set(),
                transferCount: 0,
                evidence: new Map()
            };
        }

        const group = addressGroups[address];

        group.transferCount++;

        if (tx.hash) {
            group.transactionHashes.add(tx.hash.toLowerCase());

            if (isOutgoing) {
                group.outgoingHashes.add(tx.hash.toLowerCase());
            } else {
                group.incomingHashes.add(tx.hash.toLowerCase());
            }
        }

        // Preserve separate transfer events within one transaction.
        const evidenceKey =
            `${tx.hash || "unknown"}-${tx.uniqueId || group.transferCount}`;

        if (!group.evidence.has(evidenceKey)) {
            group.evidence.set(evidenceKey, {
                hash: tx.hash || null,
                uniqueId: tx.uniqueId || null,
                from: tx.from || null,
                to: tx.to || null,
                value: tx.value ?? null,
                asset: tx.asset || null,
                category: tx.category || null,
                blockNumber: tx.blockNum || null,
                timestamp: tx.metadata?.blockTimestamp || null
            });
        }
    });

    Object.values(addressGroups).forEach((group) => {
        const transactionCount = group.transactionHashes.size;

        if (transactionCount >= REPEATED_TRANSFER_THRESHOLD) {
            alerts.push({
                type: "REPEATED_INTERACTION",
                severity: "MEDIUM",
                title: "Repeated Wallet Interaction",
                description:
                    `${transactionCount} unique transactions involving ` +
                    `${group.address} were found in the retrieved history.`,
                address: group.address,
                count: transactionCount,
                transferCount: group.transferCount,
                incomingCount: group.incomingHashes.size,
                outgoingCount: group.outgoingHashes.size,

                evidence: [...group.evidence.values()]
                    .sort((a, b) => {
                        return Number(
                            BigInt(b.blockNumber || "0") -
                            BigInt(a.blockNumber || "0")
                        );
                    })
                    .slice(0, MAX_EVIDENCE_PER_ALERT)
            });
        }
    });

    return {
        walletAddress,
        transactionsAnalyzed: transactions.length,
        alertCount: alerts.length,
        alerts,
        generatedAt: new Date().toISOString()
    };
};

module.exports = { analyzeWalletSecurity };