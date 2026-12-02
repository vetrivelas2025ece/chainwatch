// const API_URL = "http://localhost:5000/api/wallets";

// // Fetch all wallets
// export const getWallets = async () => {
//     const response = await fetch(API_URL);

//     if (!response.ok) {
//         throw new Error("Failed to fetch wallets");
//     }

//     return await response.json();
// };


const API_URL = "http://localhost:5000/api/wallets";

// Fetch all wallets
export const getWallets = async () => {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Failed to fetch wallets");
    }

    return await response.json();
};

// Add a new wallet
export const addWallet = async (walletData) => {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(walletData)
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to add wallet");
    }

    return result;
};


// Delete a wallet
export const deleteWallet = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to delete wallet");
    }

    return result;
};


// Update a wallet
export const updateWallet = async (id, walletData) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(walletData)
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to update wallet");
    }

    return result;
};

