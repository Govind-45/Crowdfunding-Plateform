import "./Hero.css";
import { FaArrowRight, FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";

function Hero() {
    return (
        <section className="hero">

            <div className="hero-container">

                <div className="hero-left">

                    <span className="hero-badge">
                        🚀 India's Trusted Crowdfunding Platform
                    </span>

                    <h1>
                        Empower Dreams <br />
                        Through Community
                    </h1>

                    <p>
                        Raise funds for education, medical emergencies,
                        startups and social causes. Help people and make
                        a real difference with CrowdFundX.
                    </p>

                    <div className="hero-buttons">

                        <Link
                            to="/create-campaign"
                            className="primary-btn"
                        >
                            Start Campaign
                            <FaArrowRight />
                        </Link>

                        <a
                            href="#featured"
                            className="secondary-btn"
                        >
                            Explore Campaigns
                        </a>

                    </div>

                    <div className="hero-search">

                        <FaSearch />

                        <input
                            type="text"
                            placeholder="Search campaigns..."
                        />

                    </div>

                </div>

                <div className="hero-right">

                    <img
                        src="https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=800"
                        alt="Crowdfunding"
                    />

                </div>

            </div>

        </section>
    );
}

export default Hero;