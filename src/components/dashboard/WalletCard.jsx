
import {
    Wallet,
    Copy,
    ShieldCheck
} from "lucide-react";

const WalletCard = ({
    wallet,
    balance,
    balanceLoading,
    onCopy
}) => {
    const shortAddress = `${wallet.address.slice(0, 6)}...${wallet.address.slice(-4)}`;

    return (
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">

            {/* Card Header */}
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-slate-800">
                    {wallet.label || "My Wallet"}
                </h3>

                <span className={`text-xs px-3 py-1 rounded-full ${
                    wallet.isMonitored
                        ? "bg-green-100 text-green-700"
                        : "bg-slate-100 text-slate-600"
                }`}>
                    {wallet.isMonitored ? "Monitoring ON" : "Monitoring OFF"}
                </span>
            </div>

            {/* Wallet Information */}
            <div className="flex items-center gap-3 mb-6">

                <div className="bg-blue-100 p-3 rounded-lg">
                    <Wallet size={24} className="text-blue-600" />
                </div>

                <div className="min-w-0">
                    <h4 className="font-medium text-slate-800">
                        {wallet.label || "My Wallet"}
                    </h4>

                    <p className="text-sm text-slate-500">
                        {shortAddress}
                    </p>
                </div>

                <button
                    onClick={() => onCopy(wallet.address)}
                    className="ml-auto text-slate-400 hover:text-blue-600"
                    title="Copy wallet address"
                >
                    <Copy size={18} />
                </button>

            </div>

            <hr className="border-slate-200 mb-5" />

            {/* Live Balance */}
            <p className="text-sm text-slate-500 mb-1">
                Sepolia ETH Balance
            </p>

            <h2 className="text-3xl font-bold text-slate-900 mb-5">
                {balanceLoading
                    ? "Loading..."
                    : balance !== undefined && balance !== null
                        ? `${balance} ETH`
                        : "Unavailable"}
            </h2>

            {/* Network */}
            <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-slate-500">
                    Network
                </span>

                <span className="text-sm font-medium text-slate-700">
                    Ethereum Sepolia
                </span>
            </div>

            {/* Monitoring Status */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <ShieldCheck size={18} className="text-green-600" />

                    <span className="text-sm text-slate-500">
                        Wallet Status
                    </span>
                </div>

                <span className="font-semibold text-slate-800">
                    {wallet.isMonitored ? "Protected" : "Paused"}
                </span>
            </div>

        </div>
    );
};

export default WalletCard;
