import "./CampaignDetails.css";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../../api/axios";

function CampaignDetails() {

    const { id } = useParams();

    const [campaign, setCampaign] = useState(null);
    const [loading, setLoading] = useState(true);

    const [amount, setAmount] = useState("");

    useEffect(() => {

        fetchCampaign();

    }, []);

    const fetchCampaign = async () => {

        try {

            const res = await API.get(`/campaigns/${id}`);

            setCampaign(res.data.campaign);

        }

        catch (err) {

            console.log(err);

        }

        finally {

            setLoading(false);

        }

    };

    const handleDonate = async () => {

        if (!localStorage.getItem("token")) {

            alert("Please login first.");

            return;

        }

        if (!amount || Number(amount) <= 0) {

            alert("Enter a valid amount.");

            return;

        }

        try {

            const token = localStorage.getItem("token");

            await API.post(

                `/donations/${id}`,

                {

                    amount

                },

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            alert("🎉 Donation Successful");

            setAmount("");

            fetchCampaign();

        }

        catch (err) {

            console.log(err);

            alert("Donation Failed");

        }

    };

    if (loading) {

        return <h2 style={{ padding: "120px" }}>Loading...</h2>;

    }

    if (!campaign) {

        return <h2 style={{ padding: "120px" }}>Campaign Not Found</h2>;

    }

    return (

        <section className="campaign-details">

            <div className="details-container">

                <div className="details-image">

                    <img

                        src={

                            campaign.image ||

                            "https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=900"

                        }

                        alt={campaign.title}

                    />

                </div>

                <div className="details-content">

                    <span className="category-badge">

                        {campaign.category}

                    </span>

                    <h1>

                        {campaign.title}

                    </h1>

                    <p className="description">

                        {campaign.description}

                    </p>

                    <div className="campaign-info">

                        <p>

                            <strong>Goal Amount:</strong>

                            ₹{campaign.goalAmount}

                        </p>

                        <p>

                            <strong>Raised Amount:</strong>

                            ₹{campaign.raisedAmount}

                        </p>

                        <p>

                            <strong>Location:</strong>

                            {campaign.location}

                        </p>

                        <p>

                            <strong>Status:</strong>

                            {campaign.status}

                        </p>

                    </div>

                    <div className="progress-bar">

                        <div

                            className="progress-fill"

                            style={{

                                width: `${Math.min(

                                    (campaign.raisedAmount / campaign.goalAmount) * 100,

                                    100

                                )}%`

                            }}

                        ></div>

                    </div>

                    <input

                        type="number"

                        placeholder="Enter Donation Amount"

                        value={amount}

                        onChange={(e) => setAmount(e.target.value)}

                        className="donation-input"

                    />

                    <button

                        className="donate-btn"

                        onClick={handleDonate}

                    >

                        Donate Now

                    </button>

                </div>

            </div>

        </section>

    );

}

export default CampaignDetails;