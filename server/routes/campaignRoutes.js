const express = require("express");
const router = express.Router();

const {
  createCampaign,
  getAllCampaigns,
  getSingleCampaign,
  updateCampaign,
  deleteCampaign,
} = require("../controllers/campaignController");

const authMiddleware = require("../middleware/authMiddleware");

// Public Routes
router.get("/", getAllCampaigns);
router.get("/:id", getSingleCampaign);

// Protected Routes
router.post("/", authMiddleware, createCampaign);
router.put("/:id", authMiddleware, updateCampaign);
router.delete("/:id", authMiddleware, deleteCampaign);

module.exports = router;