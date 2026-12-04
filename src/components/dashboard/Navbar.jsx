
import {
    Search,
    Bell,
    UserRound,
    Menu,
    LogOut
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Navbar = ({ onMenuClick }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            console.error("Logout error:", error);
        } finally {
            navigate("/login", { replace: true });
        }
    };

    return (
        <header className="min-h-20 bg-white border-b border-slate-200 flex items-center justify-between gap-3 px-4 md:px-8">

            <div className="flex items-center gap-3">
                <button
                    onClick={onMenuClick}
                    className="md:hidden text-slate-700"
                >
                    <Menu size={24} />
                </button>

                <div>
                    <h2 className="text-xl font-semibold text-slate-800">
                        Dashboard
                    </h2>
                    <p className="text-sm text-slate-500 hidden sm:block">
                        Monitor your blockchain security
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-3 md:gap-6">

                <div className="hidden sm:flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-lg">
                    <Search size={18} className="text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="bg-transparent outline-none text-sm w-24 md:w-32"
                    />
                </div>

                <button className="relative text-slate-600">
                    <Bell size={22} />
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
                </button>

                <div className="flex items-center gap-2">
                    <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center">
                        <UserRound size={20} className="text-blue-600" />
                    </div>

                    <div className="hidden sm:block">
                        <p className="text-sm font-medium text-slate-800">
                            {user?.name || "User"}
                        </p>
                        <p className="text-xs text-slate-500">
                            {user?.email || ""}
                        </p>
                    </div>
                </div>

                <button
                    onClick={handleLogout}
                    title="Logout"
                    className="flex items-center gap-2 text-sm font-medium text-red-600 hover:bg-red-50 px-3 py-2 rounded-lg transition"
                >
                    <LogOut size={18} />
                    <span className="hidden sm:inline">Logout</span>
                </button>

            </div>
        </header>
    );
};

export default Navbar;
