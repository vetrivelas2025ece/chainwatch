
import { CheckCircle, AlertTriangle, XCircle } from "lucide-react";

const SystemBanner = () => {
  const isActive =
    import.meta.env.VITE_SYSTEM_BANNER_ACTIVE === "true";

  const bannerType =
    import.meta.env.VITE_SYSTEM_BANNER_TYPE || "success";

  const message =
    import.meta.env.VITE_SYSTEM_BANNER_MESSAGE ||
    "System status is currently unavailable.";

  if (!isActive) return null;

  const styles = {
    success: {
      icon: CheckCircle,
      className: "bg-green-50 text-green-700 border-green-200",
    },
    warning: {
      icon: AlertTriangle,
      className: "bg-yellow-50 text-yellow-700 border-yellow-200",
    },
    error: {
      icon: XCircle,
      className: "bg-red-50 text-red-700 border-red-200",
    },
  };

  const currentStyle = styles[bannerType] || styles.success;
  const Icon = currentStyle.icon;

  return (
    <div
      className={`flex items-center gap-3 border-b px-5 py-3 text-sm ${currentStyle.className}`}
    >
      <Icon size={18} />
      <p>{message}</p>
    </div>
  );
};

export default SystemBanner;
