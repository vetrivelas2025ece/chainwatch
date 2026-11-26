
import {
  Wallet,
  Copy,
  ShieldCheck,
  Activity,
} from "lucide-react";

const WalletCard = () => {
  const wallet = {
    name: "Main Wallet",
    address: "0x71C7...976F",
    balance: "2.45 ETH",
    network: "Ethereum Sepolia",
    riskScore: 12,
  };

  const isLowRisk = wallet.riskScore < 30;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">

      {/* Card Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-slate-800">
          Wallet Overview
        </h3>

        <span className={`text-xs px-3 py-1 rounded-full ${
          isLowRisk
            ? "bg-green-100 text-green-700"
            : "bg-red-100 text-red-700"
        }`}>
          {isLowRisk ? "Low Risk" : "High Risk"}
        </span>
      </div>

      {/* Wallet Information */}
      <div className="flex items-center gap-3 mb-6">

        <div className="bg-blue-100 p-3 rounded-lg">
          <Wallet size={24} className="text-blue-600" />
        </div>

        <div>
          <h4 className="font-medium text-slate-800">
            {wallet.name}
          </h4>

          <p className="text-sm text-slate-500">
            {wallet.address}
          </p>
        </div>

        <button className="ml-auto text-slate-400 hover:text-blue-600">
          <Copy size={18} />
        </button>

      </div>

      <hr className="border-slate-200 mb-5" />

      {/* Balance */}
      <p className="text-sm text-slate-500 mb-1">
        Wallet Balance
      </p>

      <h2 className="text-3xl font-bold text-slate-900 mb-5">
        {wallet.balance}
      </h2>

      {/* Network */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-slate-500">
          Network
        </span>

        <span className="text-sm font-medium text-slate-700">
          {wallet.network}
        </span>
      </div>

      {/* Risk Score */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck size={18} className="text-green-600" />

          <span className="text-sm text-slate-500">
            Risk Score
          </span>
        </div>

        <span className="font-semibold text-slate-800">
          {wallet.riskScore}/100
        </span>
      </div>

    </div>
  );
};

export default WalletCard;
