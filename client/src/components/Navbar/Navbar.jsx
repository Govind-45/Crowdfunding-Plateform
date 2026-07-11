import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const isLoggedIn = !!token;

    const handleLogout = () => {

        const confirmLogout = window.confirm(

            "Are you sure you want to logout?"

        );

        if (!confirmLogout) {

            return;

        }

        localStorage.removeItem("token");

        localStorage.removeItem("user");

        navigate("/");

        window.location.reload();

    };

    return (

        <nav className="navbar">

            <div className="navbar-container">

                <Link
                    to="/"
                    className="logo"
                >

                    Crowd<span>FundX</span>

                </Link>

                <ul className="nav-links">

                    <li>

                        <Link to="/">

                            Home

                        </Link>

                    </li>

                    <li>

                        <a href="/#featured">

                            Explore

                        </a>

                    </li>

                    <li>

                        <a href="/#categories">

                            Categories

                        </a>

                    </li>

                    <li>

                        <a href="/#about">

                            About

                        </a>

                    </li>

                    {

                        isLoggedIn && (

                            <>

                                <li>

                                    <Link to="/dashboard">

                                        Dashboard

                                    </Link>

                                </li>

                                <li>

                                    <Link to="/my-campaigns">

                                        My Campaigns

                                    </Link>

                                </li>

                                <li>

                                    <Link to="/profile">

                                        Profile

                                    </Link>

                                </li>

                            </>

                        )

                    }

                </ul>

                <div className="nav-buttons">

                    {

                        isLoggedIn ?

                            <>

                                <Link
                                    to="/create-campaign"
                                    className="register-btn"
                                >

                                    Start Campaign

                                </Link>

                                <button
                                    className="login-btn"
                                    onClick={handleLogout}
                                >

                                    Logout

                                </button>

                            </>

                            :

                            <>

                                <Link
                                    to="/login"
                                    className="login-btn"
                                >

                                    Login

                                </Link>

                                <Link
                                    to="/register"
                                    className="register-btn"
                                >

                                    Register

                                </Link>

                            </>

                    }

                </div>

            </div>

        </nav>

    );

}

export default Navbar;