import "./Dashboard.css";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../../api/axios";
import Navbar from "../../components/Navbar/Navbar";

function Dashboard() {

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

    const [stats, setStats] = useState({

        totalCampaigns: 0,
        activeCampaigns: 0,
        totalGoal: 0,
        totalRaised: 0

    });

    const [recentCampaigns, setRecentCampaigns] = useState([]);

    useEffect(() => {

        fetchDashboardData();

    }, []);

    const fetchDashboardData = async () => {

        try {

            const res = await API.get("/campaigns");

            const myCampaigns = res.data.campaigns.filter(

                (campaign) => campaign.creator?._id === user._id

            );

            const totalGoal = myCampaigns.reduce(

                (sum, campaign) => sum + Number(campaign.goalAmount || 0),

                0

            );

            const totalRaised = myCampaigns.reduce(

                (sum, campaign) => sum + Number(campaign.raisedAmount || 0),

                0

            );

            const activeCampaigns = myCampaigns.filter(

                (campaign) => campaign.status === "Active"

            ).length;

            setStats({

                totalCampaigns: myCampaigns.length,

                activeCampaigns,

                totalGoal,

                totalRaised

            });

            setRecentCampaigns(myCampaigns.slice(0, 5));

        }

        catch (err) {

            console.log(err);

        }

    };

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");

    };

    return (

        <>

            <Navbar />

            <section className="dashboard">

                <div className="dashboard-container">

                    <h1>

                        Welcome, {user?.fullName || "User"} 👋

                    </h1>

                    <p>

                        Manage all your crowdfunding campaigns from one place.

                    </p>

                    <div className="dashboard-cards">

                        <div className="dashboard-card">

                            <h2>Total Campaigns</h2>

                            <span>{stats.totalCampaigns}</span>

                        </div>

                        <div className="dashboard-card">

                            <h2>Active Campaigns</h2>

                            <span>{stats.activeCampaigns}</span>

                        </div>

                        <div className="dashboard-card">

                            <h2>Total Goal</h2>

                            <span>₹{stats.totalGoal}</span>

                        </div>

                        <div className="dashboard-card">

                            <h2>Total Raised</h2>

                            <span>₹{stats.totalRaised}</span>

                        </div>

                    </div>

                    <div className="recent-section">

                        <h2>

                            Recent Campaigns

                        </h2>

                        {

                            recentCampaigns.length === 0 ?

                                <p>

                                    No campaigns found.

                                </p>

                                :

                                recentCampaigns.map((campaign) => (

                                    <div
                                        className="recent-card"
                                        key={campaign._id}
                                    >

                                        <img
                                            src={campaign.image}
                                            alt={campaign.title}
                                        />

                                        <div>

                                            <h3>

                                                {campaign.title}

                                            </h3>

                                            <p>

                                                Goal : ₹{campaign.goalAmount}

                                            </p>

                                            <p>

                                                Status : {campaign.status}

                                            </p>

                                        </div>

                                    </div>

                                ))

                        }

                    </div>

                </div>

            </section>

        </>

    );

}

export default Dashboard;