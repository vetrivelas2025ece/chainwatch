
import {
    ShieldCheck,
    LayoutDashboard,
    Wallet,
    ArrowLeftRight,
    ShieldAlert,
    Bot,
    X,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const Sidebar = ({ isOpen, onClose }) => {

    const navItems = [
        {
            label: "Dashboard",
            path: "/dashboard",
            icon: LayoutDashboard
        },
        {
            label: "Wallet Monitoring",
            path: "/wallet-monitoring",
            icon: Wallet
        },
        {
            label: "Transactions",
            path: "/transactions",
            icon: ArrowLeftRight
        },
        {
            label: "Security Alerts",
            path: "/security-alerts",
            icon: ShieldAlert
        },
        {
            label: "AI Investigation",
            path: "/ai-investigation",
            icon: Bot
        },
    ];

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    onClick={onClose}
                    className="fixed inset-0 bg-black/50 z-40 md:hidden"
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50 w-64 min-h-screen bg-slate-950 text-white flex flex-col transform transition-transform duration-300 md:static md:translate-x-0 ${
                    isOpen ? "translate-x-0" : "-translate-x-full"
                }`}
            >

                {/* Logo */}
                <div className="flex items-center justify-between px-6 py-6 border-b border-slate-800">

                    <div className="flex items-center gap-3">
                        <ShieldCheck
                            size={28}
                            className="text-blue-400"
                        />

                        <h1 className="text-xl font-bold">
                            ChainWatch AI
                        </h1>
                    </div>

                    <button
                        onClick={onClose}
                        className="md:hidden"
                    >
                        <X size={22} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-4 py-6">

                    <p className="text-xs text-slate-500 uppercase tracking-wider mb-4">
                        Workspace
                    </p>

                    <div className="space-y-2">

                        {navItems.map((item) => {
                            const Icon = item.icon;

                            return (
                                <NavLink
                                    key={item.label}
                                    to={item.path}
                                    onClick={onClose}
                                    className={({ isActive }) =>
                                        `w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition ${
                                            isActive
                                                ? "bg-blue-600 text-white"
                                                : "text-slate-400 hover:bg-slate-800 hover:text-white"
                                        }`
                                    }
                                >
                                    <Icon size={20} />

                                    <span>{item.label}</span>

                                </NavLink>
                            );
                        })}

                    </div>
                </nav>

                {/* Footer */}
                <div className="px-6 py-5 border-t border-slate-800">

                    <p className="text-xs text-slate-500">
                        Network
                    </p>

                    <p className="text-sm text-green-400 mt-1">
                        ● Ethereum Sepolia
                    </p>

                </div>

            </aside>
        </>
    );
};

export default Sidebar;
