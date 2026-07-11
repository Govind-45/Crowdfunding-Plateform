import "./EditCampaign.css";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../api/axios";

function EditCampaign() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);

    const [formData, setFormData] = useState({

        title: "",
        description: "",
        category: "",
        goalAmount: "",
        location: "",
        image: ""

    });

    useEffect(() => {

        fetchCampaign();

    }, []);

    const fetchCampaign = async () => {

        try {

            const res = await API.get(`/campaigns/${id}`);

            setFormData({

                title: res.data.campaign.title || "",

                description: res.data.campaign.description || "",

                category: res.data.campaign.category || "",

                goalAmount: res.data.campaign.goalAmount || "",

                location: res.data.campaign.location || "",

                image: res.data.campaign.image || ""

            });

        }

        catch (err) {

            console.log(err);

            alert("Unable to load campaign.");

        }

        finally {

            setLoading(false);

        }

    };

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const token = localStorage.getItem("token");

            await API.put(

                `/campaigns/${id}`,

                formData,

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            alert("Campaign Updated Successfully");

            navigate("/my-campaigns");

        }

        catch (err) {

            console.log(err);

            alert("Unable to update campaign.");

        }

    };

    if (loading) {

        return <h2 className="loading">Loading...</h2>;

    }

    return (

        <section className="edit-campaign">

            <div className="edit-container">

                <h1>Edit Campaign</h1>

                <p>Update your campaign information.</p>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="title"
                        placeholder="Campaign Title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="description"
                        placeholder="Description"
                        rows="6"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    ></textarea>

                    <input
                        type="text"
                        name="category"
                        placeholder="Category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="goalAmount"
                        placeholder="Goal Amount"
                        value={formData.goalAmount}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="location"
                        placeholder="Location"
                        value={formData.location}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="image"
                        placeholder="Image URL"
                        value={formData.image}
                        onChange={handleChange}
                    />

                    <button type="submit">

                        Update Campaign

                    </button>

                </form>

            </div>

        </section>

    );

}

export default EditCampaign;