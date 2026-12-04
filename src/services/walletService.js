
const API_URL = "http://localhost:5000/api";

// Reusable API request helper
const apiRequest = async (url, options = {}) => {
    const response = await fetch(url, {
        ...options,
        credentials: "include"
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "API request failed");
    }

    return result;
};

// Fetch all wallets
export const getWallets = async () => {
    return apiRequest(`${API_URL}/wallets`);
};

// Add a new wallet
export const addWallet = async (walletData) => {
    return apiRequest(`${API_URL}/wallets`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(walletData)
    });
};

// Delete a wallet
export const deleteWallet = async (id) => {
    return apiRequest(`${API_URL}/wallets/${id}`, {
        method: "DELETE"
    });
};

// Update a wallet
export const updateWallet = async (id, walletData) => {
    return apiRequest(`${API_URL}/wallets/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(walletData)
    });
};

// Toggle wallet monitoring
export const toggleWalletMonitoring = async (id) => {
    return apiRequest(`${API_URL}/wallets/${id}/monitor`, {
        method: "PATCH"
    });
};

// Fetch wallet balance
export const getWalletBalance = async (id) => {
    return apiRequest(`${API_URL}/wallets/${id}/balance`);
};

// Fetch wallet transactions
export const getWalletTransactions = async (address) => {
    const result = await apiRequest(
        `${API_URL}/transactions/${address}`
    );

    if (!result.success) {
        throw new Error(result.message || "Failed to fetch transactions");
    }

    return result.data;
};

// Fetch security alerts
export const getSecurityAlerts = async (address) => {
    const result = await apiRequest(
        `${API_URL}/security/${address}`
    );

    if (!result.success) {
        throw new Error(result.message || "Failed to fetch security alerts");
    }

    return result.data;
};
