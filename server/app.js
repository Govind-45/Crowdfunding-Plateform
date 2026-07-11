const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const methodOverride = require("method-override");

const userRoutes = require("./routes/userRoutes");
const campaignRoutes = require("./routes/campaignRoutes");
const donationRoutes = require("./routes/donationRoutes");
const protect = require("./middleware/authMiddleware");

const app = express();

// ==========================
// Middlewares
// ==========================

app.use(
  cors({
    origin: true,
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(methodOverride("_method"));
app.use("/uploads", express.static("uploads"));

// ==========================
// Logger
// ==========================

app.use((req, res, next) => {
  console.log("REQUEST:", req.method, req.originalUrl);
  next();
});

// ==========================
// API Routes
// ==========================

app.use("/api/users", userRoutes);

app.use("/api/campaigns", campaignRoutes);

app.use("/api/donations", donationRoutes);

// ==========================
// Protected Test Route
// ==========================

app.get("/api/profile", protect, (req, res) => {

  res.status(200).json({

    success: true,

    message: "Protected Route Accessed",

    user: req.user

  });

});

// ==========================
// Root Route
// ==========================

app.get("/", (req, res) => {

  res.status(200).json({

    success: true,

    message: "🚀 CrowdFundX Backend is Running Successfully"

  });

});

// ==========================
// 404 Route
// ==========================

app.use((req, res) => {

  res.status(404).json({

    success: false,

    message: "Route Not Found"

  });

});

module.exports = app;