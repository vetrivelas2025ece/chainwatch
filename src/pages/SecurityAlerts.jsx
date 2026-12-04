
import { useState, useEffect, useRef } from "react";

import Sidebar from "../components/dashboard/Sidebar";
import Navbar from "../components/dashboard/Navbar";
import SystemBanner from "../components/dashboard/SystemBanner";

import {
    getWallets,
    getSecurityAlerts
} from "../services/walletService";

import {
    ShieldAlert,
    AlertTriangle,
    RefreshCw,
    Activity,
    ShieldCheck,
    ChevronDown,
    ChevronUp,
    ExternalLink
} from "lucide-react";

const SecurityAlerts = () => {
    const requestId = useRef(0);

    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const [wallets, setWallets] = useState([]);
    const [selectedWallet, setSelectedWallet] = useState("");

    const [alerts, setAlerts] = useState([]);
    const [transactionsAnalyzed, setTransactionsAnalyzed] = useState(0);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [expandedAlert, setExpandedAlert] = useState(null);

    // Fetch saved wallets
    const fetchWallets = async () => {
        try {
            const result = await getWallets();
            const walletList = result.data || [];

            setWallets(walletList);

            if (walletList.length > 0) {
                setSelectedWallet(walletList[0].address);
            } else {
                setSelectedWallet("");
                setAlerts([]);
                setTransactionsAnalyzed(0);
            }
        } catch (err) {
            console.error("Wallet loading failed:", err);
            setError("Unable to load wallets");
        }
    };

    // Fetch security analysis with request protection
    const fetchAlerts = async (address) => {
        if (!address) return;

        const currentRequest = ++requestId.current;

        try {
            setLoading(true);
            setError("");
            setExpandedAlert(null);

            const result = await getSecurityAlerts(address);

            // Ignore outdated responses
            if (currentRequest !== requestId.current) return;

            console.log("Security analysis:", {
                wallet: address,
                alertCount: result.alerts?.length,
                transactionsAnalyzed: result.transactionsAnalyzed
            });

            setAlerts(Array.isArray(result.alerts) ? result.alerts : []);

            setTransactionsAnalyzed(
                result.transactionsAnalyzed ?? 0
            );

        } catch (err) {
            // Ignore errors from outdated requests
            if (currentRequest !== requestId.current) return;

            console.error("Security analysis failed:", err);

            setError(err.message || "Security analysis failed");
            setAlerts([]);
            setTransactionsAnalyzed(0);

        } finally {
            // Only the latest request controls loading
            if (currentRequest === requestId.current) {
                setLoading(false);
            }
        }
    };

    // Load wallets on page mount
    useEffect(() => {
        fetchWallets();

        return () => {
            requestId.current++;
        };
    }, []);

    // Analyze whenever selected wallet changes
    useEffect(() => {
        if (selectedWallet) {
            fetchAlerts(selectedWallet);
        }
    }, [selectedWallet]);

    // Severity styling
    const getSeverityStyle = (severity) => {
        if (severity === "HIGH") {
            return "bg-red-100 text-red-700";
        }

        if (severity === "MEDIUM") {
            return "bg-orange-100 text-orange-700";
        }

        return "bg-blue-100 text-blue-700";
    };

    // Format Ethereum address
    const formatAddress = (address) => {
        if (!address) return "Unknown";

        return `${address.slice(0, 6)}...${address.slice(-4)}`;
    };

    // Format token value
    const formatValue = (value, asset) => {
        if (value === null || value === undefined) {
            return "Value unavailable";
        }

        const numericValue = Number(value);

        if (!Number.isFinite(numericValue)) {
            return "Invalid value";
        }

        return `${numericValue.toLocaleString()} ${asset || ""}`.trim();
    };

    // Format transaction timestamp
    const formatDate = (timestamp) => {
        if (!timestamp) return "Timestamp unavailable";

        const date = new Date(timestamp);

        if (Number.isNaN(date.getTime())) {
            return "Invalid timestamp";
        }

        return date.toLocaleString();
    };

    // Expand or collapse evidence
    const toggleEvidence = (index) => {
        setExpandedAlert((previous) =>
            previous === index ? null : index
        );
    };

    return (
        <div className="flex min-h-screen bg-slate-50">

            <Sidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            <div className="flex-1 min-w-0">

                <SystemBanner />

                <Navbar
                    onMenuClick={() => setIsSidebarOpen(true)}
                />

                <main className="p-6 space-y-6">

                    {/* Header */}

                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">
                            Security Alerts
                        </h1>

                        <p className="text-slate-500 mt-1">
                            Detect unusual activity across your monitored wallets.
                        </p>
                    </div>

                    {/* Wallet selection */}

                    <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-wrap justify-between items-end gap-4">

                        <div>
                            <label className="block text-sm font-medium text-slate-600 mb-2">
                                Select Wallet
                            </label>

                            <select
                                value={selectedWallet}
                                onChange={(e) => setSelectedWallet(e.target.value)}
                                className="border border-slate-300 rounded-lg px-3 py-2 min-w-64"
                            >
                                {wallets.map((wallet) => (
                                    <option
                                        key={wallet._id}
                                        value={wallet.address}
                                    >
                                        {wallet.label} - {formatAddress(wallet.address)}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <button
                            onClick={() => fetchAlerts(selectedWallet)}
                            disabled={loading || !selectedWallet}
                            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                        >
                            <RefreshCw
                                size={16}
                                className={loading ? "animate-spin" : ""}
                            />

                            Refresh Analysis
                        </button>

                    </div>

                    {/* Summary cards */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

                        <div className="bg-white border border-slate-200 rounded-xl p-5">
                            <div className="flex items-center justify-between">
                                <p className="text-slate-500 text-sm">
                                    Total Alerts
                                </p>

                                <ShieldAlert className="text-orange-500" />
                            </div>

                            <h2 className="text-3xl font-bold mt-3">
                                {alerts.length}
                            </h2>
                        </div>

                        <div className="bg-white border border-slate-200 rounded-xl p-5">
                            <div className="flex items-center justify-between">
                                <p className="text-slate-500 text-sm">
                                    High Severity
                                </p>

                                <AlertTriangle className="text-red-500" />
                            </div>

                            <h2 className="text-3xl font-bold mt-3">
                                {alerts.filter(
                                    (alert) => alert.severity === "HIGH"
                                ).length}
                            </h2>
                        </div>

                        <div className="bg-white border border-slate-200 rounded-xl p-5">
                            <div className="flex items-center justify-between">
                                <p className="text-slate-500 text-sm">
                                    Transfers Analysed
                                </p>

                                <Activity className="text-blue-500" />
                            </div>

                            <h2 className="text-3xl font-bold mt-3">
                                {transactionsAnalyzed}
                            </h2>
                        </div>

                    </div>

                    {/* Alert list */}

                    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">

                        <div className="p-5 border-b border-slate-200 flex items-center gap-2">
                            <ShieldAlert className="text-orange-500" />

                            <h2 className="font-semibold text-lg">
                                Detected Security Events
                            </h2>
                        </div>

                        {loading ? (

                            <div className="p-10 text-center text-slate-500">
                                Analysing wallet activity...
                            </div>

                        ) : error ? (

                            <div className="p-10 text-center text-red-500">
                                {error}
                            </div>

                        ) : alerts.length === 0 ? (

                            <div className="p-10 text-center">
                                <ShieldCheck
                                    size={40}
                                    className="mx-auto text-green-500 mb-3"
                                />

                                <h3 className="font-semibold text-slate-700">
                                    No Alerts Detected
                                </h3>

                                <p className="text-sm text-slate-500 mt-1">
                                    No activity matched the current detection rules.
                                </p>
                            </div>

                        ) : (

                            <div className="divide-y divide-slate-100">

                                {alerts.map((alert, index) => (

                                    <div
                                        key={`${alert.type}-${alert.address || alert.hash || index}`}
                                        className="p-5 hover:bg-slate-50"
                                    >

                                        {/* Alert heading */}

                                        <div className="flex flex-wrap justify-between gap-3">

                                            <div className="flex gap-3">

                                                <div className="mt-1">
                                                    <AlertTriangle
                                                        className="text-orange-500"
                                                        size={21}
                                                    />
                                                </div>

                                                <div className="min-w-0">

                                                    <h3 className="font-semibold text-slate-800">
                                                        {alert.title}
                                                    </h3>

                                                    <p className="text-sm text-slate-500 mt-1">
                                                        {alert.description}
                                                    </p>

                                                    {alert.address && (
                                                        <p className="text-xs text-slate-400 mt-2">
                                                            Counterparty: {formatAddress(alert.address)}
                                                        </p>
                                                    )}

                                                </div>

                                            </div>

                                            <div>
                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getSeverityStyle(alert.severity)}`}>
                                                    {alert.severity}
                                                </span>
                                            </div>

                                        </div>

                                        {/* Interaction statistics */}

                                        {alert.type === "REPEATED_INTERACTION" && (

                                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4 ml-8">

                                                <div className="bg-slate-100 rounded-lg p-3">
                                                    <p className="text-xs text-slate-500">
                                                        Unique Transactions
                                                    </p>

                                                    <p className="font-semibold text-slate-800 mt-1">
                                                        {alert.count ?? 0}
                                                    </p>
                                                </div>

                                                <div className="bg-slate-100 rounded-lg p-3">
                                                    <p className="text-xs text-slate-500">
                                                        Incoming
                                                    </p>

                                                    <p className="font-semibold text-green-700 mt-1">
                                                        {alert.incomingCount ?? 0}
                                                    </p>
                                                </div>

                                                <div className="bg-slate-100 rounded-lg p-3">
                                                    <p className="text-xs text-slate-500">
                                                        Outgoing
                                                    </p>

                                                    <p className="font-semibold text-blue-700 mt-1">
                                                        {alert.outgoingCount ?? 0}
                                                    </p>
                                                </div>

                                            </div>

                                        )}

                                        {/* Transaction link */}

                                        {alert.hash && (
                                            <a
                                                href={`https://sepolia.etherscan.io/tx/${alert.hash}`}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="text-xs text-blue-600 hover:underline mt-3 ml-8 inline-flex items-center gap-1"
                                            >
                                                View transaction on Etherscan
                                                <ExternalLink size={12} />
                                            </a>
                                        )}

                                        {/* Expand evidence */}

                                        {alert.evidence?.length > 0 && (

                                            <div className="mt-4 ml-8">

                                                <button
                                                    onClick={() => toggleEvidence(index)}
                                                    className="flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800"
                                                >
                                                    {expandedAlert === index
                                                        ? "Hide Transaction Evidence"
                                                        : `View Transaction Evidence (${alert.evidence.length})`
                                                    }

                                                    {expandedAlert === index
                                                        ? <ChevronUp size={16} />
                                                        : <ChevronDown size={16} />
                                                    }
                                                </button>

                                                {expandedAlert === index && (

                                                    <div className="mt-3 space-y-3">

                                                        {alert.evidence.map((tx, txIndex) => (

                                                            <div
                                                                key={`${tx.uniqueId || tx.hash}-${txIndex}`}
                                                                className="border border-slate-200 rounded-lg p-4 bg-white"
                                                            >

                                                                <div className="flex flex-wrap justify-between gap-2">

                                                                    <span className="text-xs font-semibold text-slate-500">
                                                                        Transfer #{txIndex + 1}
                                                                    </span>

                                                                    <span className="text-xs bg-slate-100 px-2 py-1 rounded">
                                                                        {tx.category || "Unknown category"}
                                                                    </span>

                                                                </div>

                                                                <div className="mt-3 space-y-2 text-sm">

                                                                    <div className="flex justify-between gap-3">
                                                                        <span className="text-slate-500">From</span>

                                                                        <span className="font-mono text-xs text-slate-700 break-all text-right">
                                                                            {formatAddress(tx.from)}
                                                                        </span>
                                                                    </div>

                                                                    <div className="flex justify-between gap-3">
                                                                        <span className="text-slate-500">To</span>

                                                                        <span className="font-mono text-xs text-slate-700 break-all text-right">
                                                                            {formatAddress(tx.to)}
                                                                        </span>
                                                                    </div>

                                                                    <div className="flex justify-between gap-3">
                                                                        <span className="text-slate-500">Value</span>

                                                                        <span className="font-medium text-slate-800">
                                                                            {formatValue(tx.value, tx.asset)}
                                                                        </span>
                                                                    </div>

                                                                    <div className="flex justify-between gap-3">
                                                                        <span className="text-slate-500">Block</span>

                                                                        <span className="text-slate-700">
                                                                            {tx.blockNumber || "Unavailable"}
                                                                        </span>
                                                                    </div>

                                                                    <div className="flex justify-between gap-3">
                                                                        <span className="text-slate-500">Timestamp</span>

                                                                        <span className="text-xs text-slate-600 text-right">
                                                                            {formatDate(tx.timestamp)}
                                                                        </span>
                                                                    </div>

                                                                </div>

                                                                {tx.hash && (
                                                                    <a
                                                                        href={`https://sepolia.etherscan.io/tx/${tx.hash}`}
                                                                        target="_blank"
                                                                        rel="noreferrer"
                                                                        className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-blue-600 hover:underline break-all"
                                                                    >
                                                                        <ExternalLink size={13} />
                                                                        View transaction on Etherscan
                                                                    </a>
                                                                )}

                                                                {tx.uniqueId && (
                                                                    <p className="text-xs text-slate-400 mt-2 break-all">
                                                                        Transfer ID: {tx.uniqueId}
                                                                    </p>
                                                                )}

                                                            </div>

                                                        ))}

                                                    </div>

                                                )}

                                            </div>

                                        )}

                                    </div>

                                ))}

                            </div>

                        )}

                    </div>

                    <p className="text-xs text-slate-400">
                        Alerts are heuristic warnings generated from retrieved transaction history. They do not establish malicious activity.
                    </p>

                </main>

            </div>
        </div>
    );
};

export default SecurityAlerts;
