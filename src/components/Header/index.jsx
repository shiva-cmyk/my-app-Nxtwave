import { Link, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { useContext } from "react";

import { WatchLaterContext } from "../../context/WatchLaterContext";

import "./index.css";

function Header() {
    const navigate = useNavigate();

    const { watchLater } = useContext(WatchLaterContext);

    const logout = () => {
        Cookies.remove("jwt_token");
        navigate("/login");
    };

    return (
        <header className="header">
            <Link to="/">
                <h2>NXTFLIX</h2>
            </Link>

            <nav>
                <Link to="/">Home</Link>

                <Link to="/watch-later">
                    Watch Later
                    {watchLater.length > 0 && (
                        <span>{watchLater.length}</span>
                    )}
                </Link>

                <button onClick={logout}>
                    Logout
                </button>
            </nav>
        </header>
    );
}

export default Header;