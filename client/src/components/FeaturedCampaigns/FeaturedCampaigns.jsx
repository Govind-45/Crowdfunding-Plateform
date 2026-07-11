import "./FeaturedCampaigns.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../api/axios";

function FeaturedCampaigns() {

    const [campaigns, setCampaigns] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const categoryImages = {

        Education:
            "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=80",

        Medical:
            "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?auto=format&fit=crop&w=900&q=80",

        Startup:
            "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",

        Environment:
            "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=900&q=80",

        "Animal Welfare":
            "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80",

        "Disaster Relief":
            "https://images.unsplash.com/photo-1469571486292-b53601020f1c?auto=format&fit=crop&w=900&q=80",

        NGO:
            "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80",

        Personal:
            "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=900&q=80"

    };

    useEffect(() => {

        fetchCampaigns();

    }, []);

    const fetchCampaigns = async () => {

        try {

            const res = await API.get("/campaigns");

            setCampaigns(res.data.campaigns);

        }

        catch (err) {

            console.log(err);

        }

        finally {

            setLoading(false);

        }

    };

    const filteredCampaigns = campaigns.filter((campaign) => {

        const matchTitle = campaign.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchCategory =
            category === "All"
                ? true
                : campaign.category === category;

        return matchTitle && matchCategory;

    });

    return (

        <section
            className="featured"
            id="featured"
        >

            <div className="container">

                <h2>

                    Featured Campaigns

                </h2>

                <p>

                    Explore campaigns created by people who need your support.

                </p>

                <div className="filter-section">

                    <input

                        type="text"

                        placeholder="🔍 Search Campaign..."

                        value={search}

                        onChange={(e) => setSearch(e.target.value)}

                        className="search-input"

                    />

                    <select

                        value={category}

                        onChange={(e) => setCategory(e.target.value)}

                        className="category-filter"

                    >

                        <option value="All">

                            All Categories

                        </option>

                        <option value="Education">

                            Education

                        </option>

                        <option value="Medical">

                            Medical

                        </option>

                        <option value="Startup">

                            Startup

                        </option>

                        <option value="Environment">

                            Environment

                        </option>

                        <option value="Animal Welfare">

                            Animal Welfare

                        </option>

                        <option value="Disaster Relief">

                            Disaster Relief

                        </option>

                        <option value="NGO">

                            NGO

                        </option>

                        <option value="Personal">

                            Personal

                        </option>

                    </select>

                </div>

                {

                    loading ?

                        <h3>

                            Loading...

                        </h3>

                        :

                        filteredCampaigns.length === 0 ?

                            <h3
                                style={{
                                    textAlign: "center",
                                    marginTop: "40px",
                                    color: "#64748B"
                                }}
                            >

                                No Campaign Found

                            </h3>

                            :

                            <div className="campaign-grid">

                                {

                                    filteredCampaigns.map((campaign) => (

                                        <div
                                            className="campaign-card"
                                            key={campaign._id}
                                        >

                                            <img

                                                src={

                                                    campaign.image

                                                        ?

                                                        campaign.image

                                                        :

                                                        categoryImages[campaign.category]

                                                }

                                                alt={campaign.title}

                                            />

                                            <div className="campaign-content">

                                                <span className="category">

                                                    {campaign.category}

                                                </span>

                                                <h3>

                                                    {campaign.title}

                                                </h3>

                                                <p>

                                                    {

                                                        campaign.description.length > 90

                                                            ?

                                                            campaign.description.substring(0,90)+"..."

                                                            :

                                                            campaign.description

                                                    }

                                                </p>

                                                <div className="campaign-info">

                                                    <span>

                                                        🎯 ₹{campaign.goalAmount}

                                                    </span>

                                                    <span>

                                                        📍 {campaign.location}

                                                    </span>

                                                </div>

                                                <Link

                                                    to={`/campaign/${campaign._id}`}

                                                    className="view-btn"

                                                >

                                                    View Details

                                                </Link>

                                            </div>

                                        </div>

                                    ))

                                }

                            </div>

                }

            </div>

        </section>

    );

}

export default FeaturedCampaigns;