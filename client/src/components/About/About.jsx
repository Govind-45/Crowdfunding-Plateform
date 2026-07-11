import "./About.css";
import { Link } from "react-router-dom";
import {
    FaShieldAlt,
    FaHandHoldingHeart,
    FaGlobe,
    FaRocket
} from "react-icons/fa";

function About() {

    return (

        <section className="about" id="about">

            <div className="about-container">

                <div className="about-header">

                    <h2>About CrowdFundX</h2>

                    <p>
                        CrowdFundX is a modern crowdfunding platform designed to
                        help individuals, startups, NGOs, and communities raise
                        funds quickly, securely, and transparently. Our mission
                        is to connect generous donors with meaningful causes and
                        make fundraising simple for everyone.
                    </p>

                </div>

                <div className="about-cards">

                    <div className="about-card">

                        <FaShieldAlt className="about-icon" />

                        <h3>Trusted Platform</h3>

                        <p>
                            Secure authentication and transparent campaign
                            management ensure complete trust.
                        </p>

                    </div>

                    <div className="about-card">

                        <FaRocket className="about-icon" />

                        <h3>Easy Fundraising</h3>

                        <p>
                            Launch your campaign within minutes and start
                            collecting donations instantly.
                        </p>

                    </div>

                    <div className="about-card">

                        <FaGlobe className="about-icon" />

                        <h3>Support Every Cause</h3>

                        <p>
                            Raise funds for education, healthcare, startups,
                            disaster relief, NGOs and much more.
                        </p>

                    </div>

                    <div className="about-card">

                        <FaHandHoldingHeart className="about-icon" />

                        <h3>Transparent Donations</h3>

                        <p>
                            Every donation updates campaign progress in real
                            time, ensuring complete transparency.
                        </p>

                    </div>

                </div>

                <div className="about-bottom">

                    <h3>Together We Can Make A Difference ❤️</h3>

                    <p>
                        Every contribution matters. Join thousands of supporters
                        and help bring meaningful ideas and important causes to
                        life through CrowdFundX.
                    </p>

                    <Link
                        to="/create-campaign"
                        className="about-btn"
                    >
                        Start Your Campaign
                    </Link>

                </div>

            </div>

        </section>

    );

}

export default About;