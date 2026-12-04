
import { useState, useEffect, useCallback } from "react";

import Sidebar from "../components/dashboard/Sidebar";
import Navbar from "../components/dashboard/Navbar";
import SystemBanner from "../components/dashboard/SystemBanner";
import WalletCard from "../components/dashboard/WalletCard";

import {
    getWallets,
    getWalletBalance,
    toggleWalletMonitoring
} from "../services/walletService";

const WalletMonitoring = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const [wallets, setWallets] = useState([]);
    const [balances, setBalances] = useState({});
    const [balanceLoading, setBalanceLoading] = useState({});

    const [loading, setLoading] = useState(true);
    const [monitoringId, setMonitoringId] = useState(null);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Fetch balance for one wallet
    const fetchBalance = async (walletId) => {
        try {
            setBalanceLoading((prev) => ({
                ...prev,
                [walletId]: true
            }));

            const result = await getWalletBalance(walletId);

            setBalances((prev) => ({
                ...prev,
                [walletId]: result.balance
            }));

        } catch (err) {
            console.error("Balance error:", err);

            setBalances((prev) => ({
                ...prev,
                [walletId]: null
            }));

        } finally {
            setBalanceLoading((prev) => ({
                ...prev,
                [walletId]: false
            }));
        }
    };

    // Fetch all wallets
    const fetchWallets = useCallback(async () => {
        try {
            setLoading(true);
            setError("");
            setSuccess("");

            const result = await getWallets();

            const walletList = result.data || [];

            setWallets(walletList);

            await Promise.all(
                walletList.map((wallet) => fetchBalance(wallet._id))
            );

        } catch (err) {
            console.error("Wallet fetch error:", err);
            setError(err.message || "Failed to load wallets");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchWallets();
    }, [fetchWallets]);

    // Toggle monitoring
    const handleToggleMonitoring = async (id) => {
        try {
            setMonitoringId(id);
            setError("");
            setSuccess("");

            const result = await toggleWalletMonitoring(id);

            setWallets((prev) =>
                prev.map((wallet) =>
                    wallet._id === id ? result.data : wallet
                )
            );

            setSuccess(result.message);

        } catch (err) {
            setError(err.message || "Failed to update monitoring");
        } finally {
            setMonitoringId(null);
        }
    };

    // Copy wallet address
    const handleCopyAddress = async (address) => {
        try {
            await navigator.clipboard.writeText(address);
            setSuccess("Wallet address copied!");
            setError("");
        } catch (err) {
            setError("Failed to copy wallet address");
        }
    };

    return (
        <div className="flex min-h-screen bg-slate-50">

            {/* Sidebar */}
            <Sidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            {/* Main Content */}
            <div className="flex-1 min-w-0">

                <SystemBanner />

                <Navbar
                    onMenuClick={() => setIsSidebarOpen(true)}
                />

                <main className="p-4 sm:p-6 md:p-8">

                    {/* Heading */}
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-8">

                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">
                                Wallet Monitoring
                            </h1>

                            <p className="text-slate-500 mt-2">
                                Monitor your connected Ethereum Sepolia wallets.
                            </p>
                        </div>

                        <button
                            onClick={fetchWallets}
                            disabled={loading}
                            className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                        >
                            {loading ? "Refreshing..." : "Refresh Wallets"}
                        </button>

                    </div>

                    {/* Feedback */}
                    {success && (
                        <p className="mb-4 text-sm text-green-600 bg-green-50 border border-green-200 rounded-lg p-3">
                            {success}
                        </p>
                    )}

                    {error && (
                        <div className="mb-4 flex items-center justify-between gap-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">
                            <p>{error}</p>

                            <button
                                onClick={fetchWallets}
                                className="bg-red-600 text-white px-3 py-2 rounded-lg"
                            >
                                Retry
                            </button>
                        </div>
                    )}

                    {/* Wallet Count */}
                    <div className="bg-white border border-slate-200 rounded-xl p-5 mb-6">
                        <p className="text-sm text-slate-500">
                            Connected Wallets
                        </p>

                        <h2 className="text-3xl font-bold text-slate-900 mt-2">
                            {wallets.length}
                        </h2>
                    </div>

                    {/* Wallet Cards */}
                    {loading ? (
                        <p className="text-slate-500">
                            Loading wallets and balances...
                        </p>
                    ) : wallets.length === 0 ? (
                        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
                            <h2 className="text-lg font-semibold text-slate-800">
                                No wallets connected
                            </h2>

                            <p className="text-slate-500 mt-2">
                                Add a wallet from the Dashboard first.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                            {wallets.map((wallet) => (
                                <div
                                    key={wallet._id}
                                    className="space-y-3"
                                >

                                    <WalletCard
                                        wallet={wallet}
                                        balance={balances[wallet._id]}
                                        balanceLoading={!!balanceLoading[wallet._id]}
                                        onCopy={handleCopyAddress}
                                    />

                                    <button
                                        onClick={() =>
                                            handleToggleMonitoring(wallet._id)
                                        }
                                        disabled={monitoringId === wallet._id}
                                        className={`w-full text-white px-4 py-3 rounded-lg disabled:opacity-50 ${
                                            wallet.isMonitored
                                                ? "bg-orange-500 hover:bg-orange-600"
                                                : "bg-green-600 hover:bg-green-700"
                                        }`}
                                    >
                                        {monitoringId === wallet._id
                                            ? "Updating..."
                                            : wallet.isMonitored
                                                ? "Turn Monitoring OFF"
                                                : "Turn Monitoring ON"}
                                    </button>

                                </div>
                            ))}

                        </div>
                    )}

                </main>
            </div>
        </div>
    );
};

export default WalletMonitoring;
