import "./Profile.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../api/axios";
import Navbar from "../../components/Navbar/Navbar";
import { MdEmail, MdPhone } from "react-icons/md";
function Profile() {

    const user = JSON.parse(localStorage.getItem("user"));

    const [stats, setStats] = useState({

        totalCampaigns: 0,
        totalGoal: 0,
        totalRaised: 0

    });

    useEffect(() => {

        fetchProfileData();

    }, []);

    const fetchProfileData = async () => {

        try {

            const res = await API.get("/campaigns");

            const myCampaigns = res.data.campaigns.filter(

                (campaign) => campaign.creator?._id === user?._id

            );

            const totalGoal = myCampaigns.reduce(

                (sum, campaign) => sum + Number(campaign.goalAmount || 0),

                0

            );

            const totalRaised = myCampaigns.reduce(

                (sum, campaign) => sum + Number(campaign.raisedAmount || 0),

                0

            );

            setStats({

                totalCampaigns: myCampaigns.length,
                totalGoal,
                totalRaised

            });

        }

        catch (err) {

            console.log(err);

        }

    };

    return (

        <>

            <Navbar />

            <section className="profile">

                <div className="profile-container">

                    <div className="profile-card">

                        <img

                            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                                user?.fullName || "User"
                            )}&background=6C63FF&color=fff&size=200`}

                            alt="Profile"

                            className="profile-avatar"

                        />

                        <h2>

                            {user?.fullName || "User"}

                        </h2>

                        <p className="profile-info">

                            <MdEmail />

                            <span>{user?.email}</span>

                        </p>

                        <p className="profile-info">

                            <MdPhone />

                            <span>{user?.phone || "Not Available"}</span>

                        </p>

                    </div>

                    <div className="profile-stats">

                        <div className="stat-card">

                            <h3>

                                Total Campaigns

                            </h3>

                            <span>

                                {stats.totalCampaigns}

                            </span>

                        </div>

                        <div className="stat-card">

                            <h3>

                                Total Goal

                            </h3>

                            <span>

                                ₹{stats.totalGoal}

                            </span>

                        </div>

                        <div className="stat-card">

                            <h3>

                                Total Raised

                            </h3>

                            <span>

                                ₹{stats.totalRaised}

                            </span>

                        </div>

                    </div>

                    <div className="profile-actions">

                        <Link

                            to="/my-campaigns"

                            className="profile-btn"

                        >

                            My Campaigns

                        </Link>

                        <Link

                            to="/create-campaign"

                            className="profile-btn"

                        >

                            Create Campaign

                        </Link>

                    </div>

                </div>

            </section>

        </>

    );

}

export default Profile;