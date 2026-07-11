import "./CreateCampaign.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";

function CreateCampaign() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        title: "",
        description: "",
        category: "",
        goalAmount: "",
        location: "",
        image: ""

    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try{

            setLoading(true);

            const res = await API.post(

                "/campaigns",

                formData

            );

            alert(res.data.message);

            navigate("/my-campaigns");

        }

        catch(err){

            console.log(err);

            alert(

                err.response?.data?.message ||

                "Unable to create campaign"

            );

        }

        finally{

            setLoading(false);

        }

    };

    return(

        <section className="create-campaign">

            <div className="form-container">

                <h2>Create Campaign</h2>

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
                        rows="5"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />

                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                    >

                        <option value="">Select Category</option>

                        <option>Education</option>
                        <option>Medical</option>
                        <option>Startup</option>
                        <option>Environment</option>
                        <option>Animal Welfare</option>
                        <option>Disaster Relief</option>

                    </select>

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
                    />

                    <input
                        type="text"
                        name="image"
                        placeholder="Image URL"
                        value={formData.image}
                        onChange={handleChange}
                    />

                    <button
                        type="submit"
                    >

                        {

                            loading

                            ?

                            "Creating..."

                            :

                            "Create Campaign"

                        }

                    </button>

                </form>

            </div>

        </section>

    );

}

export default CreateCampaign;