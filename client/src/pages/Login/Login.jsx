import "./Login.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import API from "../../api/axios";

function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        email: "",
        password: ""

    });

    const [loading, setLoading] = useState(false);

    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            const res = await API.post(

                "/users/login",

                formData

            );

            localStorage.setItem(

                "token",

                res.data.token

            );

            localStorage.setItem(

                "user",

                JSON.stringify(res.data.user)

            );

            toast.success(

                res.data.message ||

                "Login Successful"

            );

            navigate("/dashboard");

        }

        catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Login Failed"

            );

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div className="login-page">

            <div className="login-box">

                <h2>Login</h2>

                <form onSubmit={handleSubmit}>

                    <input

                        type="email"

                        name="email"

                        placeholder="Email"

                        value={formData.email}

                        onChange={handleChange}

                        required

                    />

                    <div className="password-field">

                        <input

                            type={showPassword ? "text" : "password"}

                            name="password"

                            placeholder="Password"

                            value={formData.password}

                            onChange={handleChange}

                            required

                        />

                        <span

                            className="password-toggle"

                            onClick={() => setShowPassword(!showPassword)}

                        >

                            {

                                showPassword

                                    ?

                                    <FaEyeSlash />

                                    :

                                    <FaEye />

                            }

                        </span>

                    </div>

                    <button

                        type="submit"

                        className="login-btn"

                        disabled={loading}

                    >

                        {

                            loading

                                ?

                                "Logging in..."

                                :

                                "Login"

                        }

                    </button>

                    <p className="login-link">

                        Don't have an account?{" "}

                        <Link to="/register">

                            Register

                        </Link>

                    </p>

                </form>

            </div>

        </div>

    );

}

export default Login;