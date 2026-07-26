import { Link } from "react-router-dom";
import "./index.css";

function MovieCard({ movie }) {
    const {
        id,
        title,
        poster,
        rating,
        genre,
        year,
        duration,
    } = movie;

    return (
        <Link to={`/movies/${id}`} className="movie-link">
            <div className="movie-card">

                <div className="poster-container">
                    <img
                        src={poster}
                        alt={title}
                        className="poster"
                    />

                    <span className="rating">
                        ⭐ {rating}
                    </span>

                    <div className="overlay">
                        ▶
                    </div>
                </div>

                <h3>{title}</h3>

                <p>
                    {genre} • {year} • {duration}
                </p>

            </div>
        </Link>
    );
}

export default MovieCard;