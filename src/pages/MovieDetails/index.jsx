import { useParams, useNavigate, Navigate } from "react-router-dom";
import { useContext } from "react";

import Header from "../../components/Header";
import movies from "../../data/movies";
import { WatchLaterContext } from "../../context/WatchLaterContext";

import "./index.css";

function MovieDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const { isInWatchLater, toggleWatchLater } =
        useContext(WatchLaterContext);

    const movie = movies.find(
        each => each.id === Number(id)
    );

    if (!movie) {
        return <Navigate to="/not-found" replace />;
    }

    return (
        <>
            <Header />

            <div className="details-page">

                <img
                    src={movie.backdrop}
                    alt={movie.title}
                    className="backdrop"
                />

                <div className="details-container">

                    <img
                        src={movie.poster}
                        alt={movie.title}
                        className="poster"
                    />

                    <div className="content">

                        <h1>{movie.title}</h1>

                        <p>
                            {movie.genre} • {movie.year} • {movie.duration}
                        </p>

                        <h3>⭐ {movie.rating}</h3>

                        <p>{movie.overview}</p>

                        <button
                            onClick={() => toggleWatchLater(movie)}
                        >
                            {isInWatchLater(movie.id)
                                ? "✓ Added to Watch Later"
                                : "+ Watch Later"}
                        </button>

                        <button
                            onClick={() => navigate(-1)}
                        >
                            Go Back
                        </button>

                    </div>

                </div>

            </div>
        </>
    );
}

export default MovieDetails;