import "./index.css";

function GenreFilter({ genres, selectedGenre, onChangeGenre }) {
    return (
        <div className="genre-container">
            {genres.map((genre) => (
                <button
                    key={genre}
                    className={
                        selectedGenre === genre
                            ? "genre-btn active"
                            : "genre-btn"
                    }
                    onClick={() => onChangeGenre(genre)}
                >
                    {genre}
                </button>
            ))}
        </div>
    );
}

export default GenreFilter;