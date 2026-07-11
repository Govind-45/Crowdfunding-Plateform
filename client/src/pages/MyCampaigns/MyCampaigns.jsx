import "./MyCampaigns.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import API from "../../api/axios";
import Navbar from "../../components/Navbar/Navbar";

function MyCampaigns() {

    const [campaigns, setCampaigns] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetchCampaigns();

    }, []);

    const fetchCampaigns = async () => {

        try {

            const res = await API.get("/campaigns");

            const user = JSON.parse(localStorage.getItem("user"));

            const myCampaigns = res.data.campaigns.filter(

                (campaign) => campaign.creator?._id === user._id

            );

            setCampaigns(myCampaigns);

        }

        catch (err) {

            console.log(err);

            toast.error("Unable to load campaigns.");

        }

        finally {

            setLoading(false);

        }

    };

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(

            "Are you sure you want to delete this campaign?"

        );

        if (!confirmDelete) return;

        try {

            const token = localStorage.getItem("token");

            await API.delete(`/campaigns/${id}`, {

                headers: {

                    Authorization: `Bearer ${token}`

                }

            });

            toast.success("Campaign Deleted Successfully");

            fetchCampaigns();

        }

        catch (err) {

            console.log(err);

            toast.error("Unable to delete campaign.");

        }

    };

    return (

        <>

            <Navbar />

            <section className="my-campaigns">

                <div className="container">

                    <h1>My Campaigns</h1>

                    {

                        loading ?

                            <h2>Loading...</h2>

                            :

                            campaigns.length === 0 ?

                                <h2>No Campaigns Found</h2>

                                :

                                <div className="campaign-grid">

                                    {

                                        campaigns.map((campaign) => (

                                            <div
                                                className="campaign-card"
                                                key={campaign._id}
                                            >

                                                <img
                                                    src={
                                                        campaign.image ||
                                                        "https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=800"
                                                    }
                                                    alt={campaign.title}
                                                />

                                                <div className="campaign-content">

                                                    <h3>{campaign.title}</h3>

                                                    <p>{campaign.category}</p>

                                                    <p>
                                                        Goal : ₹{campaign.goalAmount}
                                                    </p>

                                                    <p>
                                                        Raised : ₹{campaign.raisedAmount}
                                                    </p>

                                                    <p>
                                                        Status : {campaign.status}
                                                    </p>

                                                    <div className="campaign-actions">

                                                        <Link
                                                            to={`/campaign/${campaign._id}`}
                                                            className="view-btn"
                                                        >
                                                            View
                                                        </Link>

                                                        <Link
                                                            to={`/edit-campaign/${campaign._id}`}
                                                            className="edit-btn"
                                                        >
                                                            Edit
                                                        </Link>

                                                        <button
                                                            className="delete-btn"
                                                            onClick={() => handleDelete(campaign._id)}
                                                        >
                                                            Delete
                                                        </button>

                                                    </div>

                                                </div>

                                            </div>

                                        ))

                                    }

                                </div>

                    }

                </div>

            </section>

        </>

    );

}

export default MyCampaigns;