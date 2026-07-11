const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    donateToCampaign
} = require("../controllers/donationController");

// ==========================================
// Test Route
// ==========================================

router.get("/test", (req, res) => {

    res.status(200).json({

        success: true,
        message: "Donation Route Working"

    });

});

// ==========================================
// Donate To Campaign
// ==========================================

router.post(

    "/:id",

    authMiddleware,

    donateToCampaign

);

module.exports = router;