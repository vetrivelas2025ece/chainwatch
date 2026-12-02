
import Sidebar from "../components/dashboard/Sidebar";
import SystemBanner from "../components/dashboard/SystemBanner";
import Navbar from "../components/dashboard/Navbar";
import TaskCard from "../components/dashboard/TaskCard";

import { useState, useEffect } from "react";
import { getWallets, addWallet, deleteWallet, updateWallet } from "../services/walletService";
const Dashboard = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // Wallet states
    const [wallets, setWallets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [deletingId, setDeletingId] = useState(null);
    
    // Form states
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

    // Fetch wallets from backend
    useEffect(() => {
        const fetchWallets = async () => {
            try {
                const result = await getWallets();
                setWallets(result.data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchWallets();
    }, []);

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

            // Update UI immediately
            setWallets((prevWallets) => [
                ...prevWallets,
                result.data
            ]);

            // Clear form
            setAddress("");
            setLabel("");

            setSuccess("Wallet added successfully!");

        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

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

        // Remove deleted wallet from the dashboard
        setWallets((prevWallets) =>
            prevWallets.filter((wallet) => wallet._id !== id)
        );

        setSuccess("Wallet deleted successfully!");

    } catch (err) {
        setError(err.message);
    } finally {
        setDeletingId(null);
    }
};

const handleUpdateWallet = async (id) => {
    try {
        setUpdating(true);
        setError("");
        setSuccess("");

        const result = await updateWallet(id, {
            label: editLabel.trim(),
            address: editAddress.trim()
        });

        // Update the wallet in React state
        setWallets((prevWallets) =>
            prevWallets.map((wallet) =>
                wallet._id === id ? result.data : wallet
            )
        );

        // Close edit mode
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



    return (
        <div className="flex min-h-screen bg-slate-50">

            {/* Sidebar */}
            <Sidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            {/* Main Content */}
            <div className="flex-1 min-w-0">

                {/* System Status */}
                <SystemBanner />

                {/* Navbar */}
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

                        {/* Success Message */}
                        {success && (
                            <p className="text-green-600 text-sm mt-3">
                                {success}
                            </p>
                        )}

                        {/* Error Message */}
                        {error && (
                            <p className="text-red-500 text-sm mt-3">
                                {error}
                            </p>
                        )}

                    </section>

                    {/* Connected Wallets */}
                    <section>

                        <h2 className="text-xl font-bold text-slate-900 mb-5">
                            Connected Wallets ({wallets.length})
                        </h2>

                        {loading && (
                            <p className="text-slate-500">
                                Loading wallets...
                            </p>
                        )}

                        {!loading && wallets.length === 0 && !error && (
                            <p className="text-slate-500">
                                No wallets found. Add your first wallet.
                            </p>
                        )}

                        {!loading && wallets.length > 0 && (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                                {wallets.map((wallet) => (
                                    <div
                                        key={wallet._id}
                                        className="bg-white p-5 rounded-xl shadow-sm border border-slate-200"
                                    >

                                       
{editingId === wallet._id ? (
    <input
        type="text"
        value={editLabel}
        onChange={(e) => setEditLabel(e.target.value)}
        placeholder="Wallet label"
        className="w-full border border-slate-300 rounded-lg p-2 mb-3"
    />
) : (
    <h3 className="text-lg font-bold text-slate-900">
        {wallet.label}
    </h3>
)}


                                       
{editingId === wallet._id ? (
    <input
        type="text"
        value={editAddress}
        onChange={(e) => setEditAddress(e.target.value)}
        placeholder="Wallet address"
        className="w-full border border-slate-300 rounded-lg p-2 mb-3"
    />
) : (
    <p className="text-sm text-slate-500 mt-2 break-all">
        {wallet.address}
    </p>
)}


                                        <p className="text-sm text-slate-600 mt-3">
                                            Network: {wallet.network}
                                        </p>

                                        <p
                                            className={`text-sm font-medium mt-2 ${
                                                wallet.isMonitored
                                                    ? "text-green-600"
                                                    : "text-red-500"
                                            }`}
                                        >
                                            Monitoring: {wallet.isMonitored ? "Active" : "Inactive"}
                                        </p>


{editingId === wallet._id ? (
    <div className="flex gap-2 mt-4">

        <button
            type="button"
            onClick={() => handleUpdateWallet(wallet._id)}
            disabled={updating || !editLabel.trim() || !editAddress.trim()}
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
            className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600"
        >
            Cancel
        </button>

    </div>
) : (
    <div className="flex gap-2 mt-4">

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

        <button
            type="button"
            onClick={() => handleDeleteWallet(wallet._id)}
            disabled={deletingId === wallet._id}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 disabled:opacity-50"
        >
            {deletingId === wallet._id ? "Deleting..." : "Delete Wallet"}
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
