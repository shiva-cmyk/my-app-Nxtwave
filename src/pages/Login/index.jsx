
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { Navigate } from "react-router-dom";
import { signIn } from "../../api/auth";
import "./index.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError("");

        try {
            const response = await signIn(email, password);

            const token =
                response.jwt_token ||
                response.token ||
                response.jwtToken ||
                response.data?.token;

            Cookies.set("jwt_token", token, {
                expires: 7,
            });

            navigate("/");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };
    const token = Cookies.get("jwt_token");

    if (token) {
        return <Navigate to="/" replace />;
    }
    return (
        <div className="login-container">
            <div className="left-section">
                <h1 className="logo">NXTFLIX</h1>
                <h2>Unlimited movies, shows and more.</h2>
                <p>Watch anywhere. Cancel anytime.</p>
            </div>

            <div className="right-section">
                <form className="login-form" onSubmit={handleSubmit}>
                    <h1>Sign In</h1>

                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    {error && <p className="error">{error}</p>}
                    <button type="submit" disabled={loading}>
                        {loading ? "Signing In..." : "Sign In"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Login;