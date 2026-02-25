import { useParams, useNavigate, Link } from 'react-router-dom';
import { books } from '../data/books';
import { ArrowLeft, User, Book as BookIcon, Heart } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';

const BookDetails = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { toggleFavorite, isFavorite } = useFavorites();

    const book = books.find(b => b.id === id);

    if (!book) {
        return (
            <div className="not-found-page">
                <div className="not-found-content">
                    <h1>Book Not Found</h1>
                    <p>The book you are looking for doesn't exist or has been removed.</p>
                    <Link to="/books" className="back-link">
                        <ArrowLeft size={18} />
                        Back to Library
                    </Link>
                </div>
            </div>
        );
    }

    const favorited = isFavorite(book.id);

    return (
        <div className="book-details-page">
            <div className="details-container">
                <button onClick={() => navigate(-1)} className="back-button">
                    <ArrowLeft size={20} />
                    Back
                </button>

                <div className="details-content">
                    <div className="details-image-section">
                        <img src={book.image || 'https://via.placeholder.com/400x600?text=No+Image'} alt={book.title} />
                    </div>

                    <div className="details-info-section">
                        <div className="details-header">
                            <h1 className="details-title">{book.title}</h1>
                            <div className="details-meta">
                                <span className="author-tag">
                                    <User size={16} />
                                    {book.author}
                                </span>
                                <span className="topic-tag">
                                    <BookIcon size={16} />
                                    Literature
                                </span>
                            </div>
                        </div>

                        <div className="details-description">
                            <h2>About this book</h2>
                            <p>{book.longDescription}</p>
                        </div>

                        <div className="details-actions">
                            <button
                                className="primary-action"
                                onClick={() => navigate(`/books/${book.id}/read`)}
                            >
                                Start Reading
                            </button>
                            <button
                                className={`secondary-action ${favorited ? 'is-favorite' : ''}`}
                                onClick={() => toggleFavorite(book.id)}
                            >
                                <Heart size={18} fill={favorited ? "currentColor" : "none"} />
                                {favorited ? 'Remove from Favorites' : 'Add to Favorites'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;
