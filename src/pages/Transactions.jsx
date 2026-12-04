
import { useState, useEffect } from "react";

import Sidebar from "../components/dashboard/Sidebar";
import Navbar from "../components/dashboard/Navbar";
import SystemBanner from "../components/dashboard/SystemBanner";

import {
    getWallets,
    getWalletTransactions
} from "../services/walletService";

import {
    ArrowDownLeft,
    ArrowUpRight,
    RefreshCw,
    ExternalLink
} from "lucide-react";

const Transactions = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [wallets, setWallets] = useState([]);
    const [selectedWallet, setSelectedWallet] = useState("");
    const [transactions, setTransactions] = useState([]);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Fetch saved wallets
    const fetchWallets = async () => {
        try {
            const result = await getWallets();
            const walletList = result.data || [];

            setWallets(walletList);

            if (walletList.length > 0) {
                setSelectedWallet(walletList[0].address);
            }
        } catch (err) {
            setError("Unable to load wallets");
        }
    };

    // Fetch transactions for selected wallet
    const fetchTransactions = async (address) => {
        if (!address) return;

        try {
            setLoading(true);
            setError("");

            const result = await getWalletTransactions(address);

            setTransactions(result);
        } catch (err) {
            setError(err.message || "Unable to fetch transactions");
            setTransactions([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWallets();
    }, []);

    useEffect(() => {
        if (selectedWallet) {
            fetchTransactions(selectedWallet);
        }
    }, [selectedWallet]);

    const formatAddress = (address) => {
        if (!address) return "Unknown";

        return `${address.slice(0, 6)}...${address.slice(-4)}`;
    };

    const formatDate = (timestamp) => {
        if (!timestamp) return "Unavailable";

        return new Date(timestamp).toLocaleString();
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

                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">
                            Transactions
                        </h1>

                        <p className="text-slate-500 mt-1">
                            Track blockchain transfers across your wallets.
                        </p>
                    </div>

                    {/* Wallet selection and refresh */}

                    <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-wrap gap-4 items-center justify-between">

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
                            onClick={() => fetchTransactions(selectedWallet)}
                            disabled={loading || !selectedWallet}
                            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                        >
                            <RefreshCw size={16} />
                            Refresh
                        </button>

                    </div>

                    {/* Transaction count */}

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                        <div className="bg-white border border-slate-200 rounded-xl p-5">
                            <p className="text-slate-500 text-sm">
                                Transactions Found
                            </p>

                            <h2 className="text-2xl font-bold mt-2">
                                {transactions.length}
                            </h2>
                        </div>

                        <div className="bg-white border border-slate-200 rounded-xl p-5">
                            <p className="text-slate-500 text-sm">
                                Network
                            </p>

                            <h2 className="text-2xl font-bold mt-2">
                                Ethereum Sepolia
                            </h2>
                        </div>

                        <div className="bg-white border border-slate-200 rounded-xl p-5">
                            <p className="text-slate-500 text-sm">
                                Data Source
                            </p>

                            <h2 className="text-2xl font-bold mt-2">
                                Alchemy
                            </h2>
                        </div>

                    </div>

                    {/* Transaction table */}

                    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">

                        <div className="p-5 border-b border-slate-200">
                            <h2 className="font-semibold text-lg">
                                Recent Transactions
                            </h2>
                        </div>

                        {loading ? (
                            <div className="p-10 text-center text-slate-500">
                                Loading transactions...
                            </div>
                        ) : error ? (
                            <div className="p-10 text-center text-red-500">
                                {error}
                            </div>
                        ) : transactions.length === 0 ? (
                            <div className="p-10 text-center text-slate-500">
                                No transactions found for this wallet.
                            </div>
                        ) : (

                            <div className="overflow-x-auto">

                                <table className="w-full text-sm text-left">

                                    <thead className="bg-slate-50 text-slate-500">
                                        <tr>
                                            <th className="p-4">Transaction</th>
                                            <th className="p-4">From</th>
                                            <th className="p-4">To</th>
                                            <th className="p-4">Asset</th>
                                            <th className="p-4">Type</th>
                                            <th className="p-4">Block</th>
                                        </tr>
                                    </thead>

                                    <tbody>

                                        {transactions.map((tx, index) => {

                                            const isOutgoing =
                                                tx.from?.toLowerCase() ===
                                                selectedWallet.toLowerCase();

                                            return (
                                                <tr
                                                    key={tx.uniqueId || `${tx.hash}-${index}`}
                                                    className="border-t border-slate-100 hover:bg-slate-50"
                                                >

                                                    <td className="p-4">
                                                        <a
                                                            href={`https://sepolia.etherscan.io/tx/${tx.hash}`}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                            className="text-blue-600 hover:underline flex items-center gap-1"
                                                        >
                                                            {formatAddress(tx.hash)}
                                                            <ExternalLink size={13} />
                                                        </a>
                                                    </td>

                                                    <td className="p-4">
                                                        {formatAddress(tx.from)}
                                                    </td>

                                                    <td className="p-4">
                                                        {formatAddress(tx.to)}
                                                    </td>

                                                    <td className="p-4">
                                                        {tx.value ?? "NFT"}
                                                        {" "}
                                                        {tx.asset || ""}
                                                    </td>

                                                    <td className="p-4">
                                                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                                                            isOutgoing
                                                                ? "bg-orange-100 text-orange-700"
                                                                : "bg-green-100 text-green-700"
                                                        }`}>
                                                            {isOutgoing
                                                                ? <ArrowUpRight size={13} />
                                                                : <ArrowDownLeft size={13} />
                                                            }
                                                            {tx.category}
                                                        </span>
                                                    </td>

                                                    <td className="p-4">
                                                        {parseInt(tx.blockNum, 16)}
                                                    </td>

                                                </tr>
                                            );
                                        })}

                                    </tbody>

                                </table>

                            </div>
                        )}

                    </div>

                </main>

            </div>
        </div>
    );
};

export default Transactions;
