const Campaign = require("../models/Campaign");

// ======================================
// Create Campaign
// ======================================

const createCampaign = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      goalAmount,
      image,
      location,
    } = req.body;

    if (!title || !description || !category || !goalAmount) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    const campaign = await Campaign.create({
      title,
      description,
      category,
      goalAmount,
      image,
      location,
      creator: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Campaign created successfully.",
      campaign,
    });

  } catch (error) {

    console.error("Create Campaign Error:", error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

// ======================================
// Get All Campaigns
// ======================================

const getAllCampaigns = async (req, res) => {

  try {

    const campaigns = await Campaign.find()
      .populate("creator", "fullName email")
      .sort({ createdAt: -1 });

    res.status(200).json({

      success: true,

      totalCampaigns: campaigns.length,

      campaigns,

    });

  } catch (error) {

    console.error("Get Campaigns Error:", error);

    res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};

// ======================================
// Get Single Campaign
// ======================================

const getSingleCampaign = async (req, res) => {

  try {

    const campaign = await Campaign.findById(req.params.id)
      .populate("creator", "fullName email");

    if (!campaign) {

      return res.status(404).json({

        success: false,

        message: "Campaign not found.",

      });

    }

    res.status(200).json({

      success: true,

      campaign,

    });

  } catch (error) {

    console.error("Get Single Campaign Error:", error);

    res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};

// ======================================
// Update Campaign
// ======================================

const updateCampaign = async (req, res) => {

  try {

    const campaign = await Campaign.findById(req.params.id);

    if (!campaign) {

      return res.status(404).json({

        success: false,

        message: "Campaign not found.",

      });

    }

    if (campaign.creator.toString() !== req.user.id) {

      return res.status(403).json({

        success: false,

        message: "You are not authorized to update this campaign.",

      });

    }

    const updatedCampaign = await Campaign.findByIdAndUpdate(

      req.params.id,

      req.body,

      {

        new: true,

        runValidators: true,

      }

    ).populate("creator", "fullName email");

    res.status(200).json({

      success: true,

      message: "Campaign updated successfully.",

      campaign: updatedCampaign,

    });

  } catch (error) {

    console.error("Update Campaign Error:", error);

    res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};

// ======================================
// Delete Campaign
// ======================================

const deleteCampaign = async (req, res) => {

  try {

    const campaign = await Campaign.findById(req.params.id);

    if (!campaign) {

      return res.status(404).json({

        success: false,

        message: "Campaign not found.",

      });

    }

    if (campaign.creator.toString() !== req.user.id) {

      return res.status(403).json({

        success: false,

        message: "You are not authorized to delete this campaign.",

      });

    }

    await campaign.deleteOne();

    res.status(200).json({

      success: true,

      message: "Campaign deleted successfully.",

    });

  } catch (error) {

    console.error("Delete Campaign Error:", error);

    res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};

module.exports = {

  createCampaign,

  getAllCampaigns,

  getSingleCampaign,

  updateCampaign,

  deleteCampaign,

};