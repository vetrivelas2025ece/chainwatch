
import Sidebar from "../components/dashboard/Sidebar";
import SystemBanner from "../components/dashboard/SystemBanner";
import Navbar from "../components/dashboard/Navbar";
import TaskCard from "../components/dashboard/TaskCard";
import WalletCard from "../components/dashboard/WalletCard";

import { useState, useEffect, useCallback } from "react";

import {
    getWallets,
    addWallet,
    deleteWallet,
    updateWallet,
    toggleWalletMonitoring,
    getWalletBalance
} from "../services/walletService";

const Dashboard = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // Wallet states
    const [wallets, setWallets] = useState([]);
    const [loading, setLoading] = useState(true);

    // Live balance states
    const [walletBalances, setWalletBalances] = useState({});
    const [balanceLoading, setBalanceLoading] = useState({});

    const [submitting, setSubmitting] = useState(false);
    const [deletingId, setDeletingId] = useState(null);
    const [monitoringId, setMonitoringId] = useState(null);

    // Add wallet form states
    const [address, setAddress] = useState("");
    const [label, setLabel] = useState("");

    // Edit wallet states
    const [editingId, setEditingId] = useState(null);
    const [editLabel, setEditLabel] = useState("");
    const [editAddress, setEditAddress] = useState("");
    const [updating, setUpdating] = useState(false);

    // Feedback states
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Fetch wallets
    const fetchWallets = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const result = await getWallets();
            setWallets(result.data);
        } catch (err) {
            console.error("Fetch wallets error:", err);
            setError(err.message || "Failed to fetch wallets");
        } finally {
            setLoading(false);
        }
    }, []);

    // Fetch live Sepolia balance
    const fetchWalletBalance = useCallback(async (walletId) => {
        try {
            setBalanceLoading((prev) => ({
                ...prev,
                [walletId]: true
            }));

            const result = await getWalletBalance(walletId);

            setWalletBalances((prev) => ({
                ...prev,
                [walletId]: result.balance
            }));

        } catch (err) {
            console.error("Balance fetch error:", err);

            setWalletBalances((prev) => ({
                ...prev,
                [walletId]: null
            }));

        } finally {
            setBalanceLoading((prev) => ({
                ...prev,
                [walletId]: false
            }));
        }
    }, []);

    // Load wallets when Dashboard mounts
    useEffect(() => {
        fetchWallets();
    }, [fetchWallets]);

    // Fetch balances whenever the wallet list changes
    useEffect(() => {
        wallets.forEach((wallet) => {
            fetchWalletBalance(wallet._id);
        });
    }, [wallets, fetchWalletBalance]);

    // Copy wallet address
    const handleCopyAddress = async (walletAddress) => {
        try {
            await navigator.clipboard.writeText(walletAddress);
            setSuccess("Wallet address copied!");
            setError("");
        } catch (err) {
            console.error("Copy error:", err);
            setError("Failed to copy wallet address");
        }
    };

    // Add wallet
    const handleAddWallet = async (e) => {
        e.preventDefault();

        try {
            setSubmitting(true);
            setError("");
            setSuccess("");

            const result = await addWallet({
                address: address.trim(),
                network: "Ethereum",
                label: label.trim()
            });

            setWallets((prevWallets) => [
                ...prevWallets,
                result.data
            ]);

            setAddress("");
            setLabel("");

            setSuccess("Wallet added successfully!");

        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    // Delete wallet
    const handleDeleteWallet = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this wallet?"
        );

        if (!confirmed) return;

        try {
            setDeletingId(id);
            setError("");
            setSuccess("");

            await deleteWallet(id);

            setWallets((prevWallets) =>
                prevWallets.filter((wallet) => wallet._id !== id)
            );

            setWalletBalances((prev) => {
                const updated = { ...prev };
                delete updated[id];
                return updated;
            });

            setSuccess("Wallet deleted successfully!");

        } catch (err) {
            setError(err.message);
        } finally {
            setDeletingId(null);
        }
    };

    // Update wallet
    const handleUpdateWallet = async (id) => {
        try {
            setUpdating(true);
            setError("");
            setSuccess("");

            const result = await updateWallet(id, {
                label: editLabel.trim(),
                address: editAddress.trim()
            });

            setWallets((prevWallets) =>
                prevWallets.map((wallet) =>
                    wallet._id === id ? result.data : wallet
                )
            );

            setEditingId(null);
            setEditLabel("");
            setEditAddress("");

            setSuccess("Wallet updated successfully!");

        } catch (err) {
            setError(err.message);
        } finally {
            setUpdating(false);
        }
    };

    // Toggle wallet monitoring
    const handleToggleMonitoring = async (id) => {
        try {
            setMonitoringId(id);
            setError("");
            setSuccess("");

            const result = await toggleWalletMonitoring(id);

            setWallets((prevWallets) =>
                prevWallets.map((wallet) =>
                    wallet._id === id ? result.data : wallet
                )
            );

            setSuccess(result.message);

        } catch (err) {
            setError(err.message);
        } finally {
            setMonitoringId(null);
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

                    {/* Welcome Section */}
                    <div className="mb-8">
                        <h1 className="text-2xl font-bold text-slate-900">
                            Welcome to ChainWatch AI
                        </h1>

                        <p className="text-slate-500 mt-2">
                            Monitor your blockchain security from one workspace.
                        </p>
                    </div>

                    {/* Feedback Messages */}
                    {(success || error) && (
                        <div className="mb-5">

                            {success && (
                                <p className="text-green-600 text-sm bg-green-50 border border-green-200 rounded-lg p-3 mb-2">
                                    {success}
                                </p>
                            )}

                            {error && (
                                <div className="flex items-center justify-between gap-4 text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg p-3">
                                    <p>{error}</p>

                                    <button
                                        onClick={fetchWallets}
                                        disabled={loading}
                                        className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 disabled:opacity-50"
                                    >
                                        {loading ? "Retrying..." : "Retry"}
                                    </button>
                                </div>
                            )}

                        </div>
                    )}

                    {/* Add Wallet Form */}
                    <section className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-8">

                        <h2 className="text-xl font-bold text-slate-900 mb-4">
                            Add New Wallet
                        </h2>

                        <form
                            onSubmit={handleAddWallet}
                            className="space-y-4"
                        >
                            <input
                                type="text"
                                placeholder="Enter Ethereum wallet address"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                required
                                className="w-full border border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />

                            <input
                                type="text"
                                placeholder="Wallet label"
                                value={label}
                                onChange={(e) => setLabel(e.target.value)}
                                required
                                className="w-full border border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />

                            <button
                                type="submit"
                                disabled={submitting}
                                className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                            >
                                {submitting ? "Adding..." : "Add Wallet"}
                            </button>
                        </form>
                    </section>

                    {/* Connected Wallets */}
                    <section>

                        <h2 className="text-xl font-bold text-slate-900 mb-5">
                            Connected Wallets {!error && `(${wallets.length})`}
                        </h2>

                        {loading && (
                            <p className="text-slate-500">
                                Loading wallets...
                            </p>
                        )}

                        {!loading && !error && wallets.length === 0 && (
                            <p className="text-slate-500 bg-white p-6 rounded-xl border border-slate-200">
                                No wallets found. Add your first wallet.
                            </p>
                        )}

                        {!loading && wallets.length > 0 && (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                                {wallets.map((wallet) => (
                                    <div
                                        key={wallet._id}
                                        className="space-y-3"
                                    >

                                        {/* Wallet Card */}
                                        {editingId !== wallet._id && (
                                            <WalletCard
                                                wallet={wallet}
                                                balance={walletBalances[wallet._id]}
                                                balanceLoading={!!balanceLoading[wallet._id]}
                                                onCopy={handleCopyAddress}
                                            />
                                        )}

                                        {/* Edit Mode */}
                                        {editingId === wallet._id ? (
                                            <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">

                                                <h3 className="text-lg font-bold text-slate-900 mb-4">
                                                    Edit Wallet
                                                </h3>

                                                <input
                                                    type="text"
                                                    value={editLabel}
                                                    onChange={(e) => setEditLabel(e.target.value)}
                                                    placeholder="Wallet label"
                                                    className="w-full border border-slate-300 rounded-lg p-2 mb-3"
                                                />

                                                <input
                                                    type="text"
                                                    value={editAddress}
                                                    onChange={(e) => setEditAddress(e.target.value)}
                                                    placeholder="Wallet address"
                                                    className="w-full border border-slate-300 rounded-lg p-2 mb-3"
                                                />

                                                <div className="flex flex-wrap gap-2 mt-4">

                                                    <button
                                                        type="button"
                                                        onClick={() => handleUpdateWallet(wallet._id)}
                                                        disabled={
                                                            updating ||
                                                            !editLabel.trim() ||
                                                            !editAddress.trim()
                                                        }
                                                        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50"
                                                    >
                                                        {updating ? "Saving..." : "Save Changes"}
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setEditingId(null);
                                                            setEditLabel("");
                                                            setEditAddress("");
                                                        }}
                                                        disabled={updating}
                                                        className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 disabled:opacity-50"
                                                    >
                                                        Cancel
                                                    </button>

                                                </div>
                                            </div>
                                        ) : (
                                            <div className="flex flex-wrap gap-2">

                                                {/* Edit */}
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setEditingId(wallet._id);
                                                        setEditLabel(wallet.label);
                                                        setEditAddress(wallet.address);
                                                    }}
                                                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                                                >
                                                    Edit Wallet
                                                </button>

                                                {/* Monitoring Toggle */}
                                                <button
                                                    type="button"
                                                    onClick={() => handleToggleMonitoring(wallet._id)}
                                                    disabled={monitoringId === wallet._id}
                                                    className={`text-white px-4 py-2 rounded-lg disabled:opacity-50 ${
                                                        wallet.isMonitored
                                                            ? "bg-orange-500 hover:bg-orange-600"
                                                            : "bg-green-600 hover:bg-green-700"
                                                    }`}
                                                >
                                                    {monitoringId === wallet._id
                                                        ? "Updating..."
                                                        : wallet.isMonitored
                                                            ? "Turn OFF"
                                                            : "Turn ON"}
                                                </button>

                                                {/* Delete */}
                                                <button
                                                    type="button"
                                                    onClick={() => handleDeleteWallet(wallet._id)}
                                                    disabled={deletingId === wallet._id}
                                                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 disabled:opacity-50"
                                                >
                                                    {deletingId === wallet._id
                                                        ? "Deleting..."
                                                        : "Delete Wallet"}
                                                </button>

                                            </div>
                                        )}

                                    </div>
                                ))}

                            </div>
                        )}

                    </section>

                    {/* Investigation Tasks */}
                    <div className="mt-10">

                        <h2 className="text-xl font-bold text-slate-900 mb-5">
                            Security Investigation Tasks
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            <TaskCard
                                title="Investigate suspicious wallet"
                                description="Analyze unusual transactions detected from a monitored wallet."
                                priority="High"
                                status="In Progress"
                                dueDate="28 Nov 2026"
                            />

                            <TaskCard
                                title="Review transaction activity"
                                description="Examine recent Ethereum Sepolia transaction patterns."
                                priority="Medium"
                                status="Pending"
                                dueDate="30 Nov 2026"
                            />

                            <TaskCard
                                title="Verify wallet security"
                                description="Review wallet activity and identify potential risks."
                                priority="Low"
                                status="Completed"
                                dueDate="25 Nov 2026"
                            />

                        </div>
                    </div>

                </main>
            </div>
        </div>
    );
};

export default Dashboard;
