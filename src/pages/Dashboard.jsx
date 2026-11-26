
import Sidebar from "../components/dashboard/Sidebar";
import SystemBanner from "../components/dashboard/SystemBanner";
import Navbar from "../components/dashboard/Navbar";
import WalletCard from "../components/dashboard/WalletCard";
import TaskCard from "../components/dashboard/TaskCard";
import { useState } from "react";

const Dashboard = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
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
        <Navbar onMenuClick={() => setIsSidebarOpen(true)} />
        {/* Dashboard Content */}
        <main className="p-4 sm:p-6 md:p-8">

          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900">
              Welcome to ChainWatch AI
            </h1>

            <p className="text-slate-500 mt-2">
              Monitor your blockchain security from one workspace.
            </p>
          </div>

          {/* Wallet Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            <WalletCard />
          </div>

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
