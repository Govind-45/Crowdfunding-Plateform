const Donation = require("../models/Donation");
const Campaign = require("../models/Campaign");

// ==========================================
// Donate To Campaign
// ==========================================

const donateToCampaign = async (req, res) => {

    try {

        const { id } = req.params;
        const { amount, message } = req.body;

        if (!amount || Number(amount) <= 0) {

            return res.status(400).json({

                success: false,
                message: "Please enter a valid donation amount."

            });

        }

        const campaign = await Campaign.findById(id);

        if (!campaign) {

            return res.status(404).json({

                success: false,
                message: "Campaign not found."

            });

        }

        const donation = await Donation.create({

            campaign: campaign._id,
            donor: req.user._id,
            amount: Number(amount),
            message: message || ""

        });

        campaign.raisedAmount += Number(amount);

        await campaign.save();

        return res.status(201).json({

            success: true,
            message: "Donation Successful",
            donation,
            campaign

        });

    }

    catch (error) {

        console.log("DONATION ERROR:", error);

        return res.status(500).json({

            success: false,
            message: "Internal Server Error"

        });

    }

};

module.exports = {

    donateToCampaign

};