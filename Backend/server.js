
require("dotenv").config();

const transactionRoutes = require("./routes/transactionRoutes");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const walletRoutes = require("./routes/walletRoutes");
const securityRoutes = require("./routes/securityRoutes");
const aiRoutes = require("./routes/aiRoutes");
const authRoutes = require("./routes/authRoutes");
const cookieParser = require("cookie-parser");

const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const connectDB = require("./config/db");

const app = express();

// Security headers
app.use(helmet());

// CORS configuration
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/wallets", walletRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/security", securityRoutes);
app.use("/api/ai", aiRoutes);

// Health check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "ChainWatch API is running!"
    });
});

const startServer = async () => {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
        console.log(`ChainWatch server running on port ${PORT}`);
    });
};

startServer();
