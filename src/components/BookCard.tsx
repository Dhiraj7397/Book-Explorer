import { useNavigate } from 'react-router-dom';
import type { Book } from '../types/Book';
import { ChevronRight, Heart } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';

interface BookCardProps {
    book: Book;
}

const BookCard: React.FC<BookCardProps> = ({ book }) => {
    const navigate = useNavigate();
    const { isFavorite } = useFavorites();
    const favorited = isFavorite(book.id);

    return (
        <div className="book-card" onClick={() => navigate(`/books/${book.id}`)}>
            <div className="book-card-image">
                <img src={book.image || 'https://via.placeholder.com/400x600?text=No+Image'} alt={book.title} />
                {favorited && (
                    <div className="card-favorite-badge">
                        <Heart size={16} fill="#ef4444" color="#ef4444" />
                    </div>
                )}
            </div>
            <div className="book-card-content">
                <h3 className="book-card-title">{book.title}</h3>
                <p className="book-card-author">by {book.author}</p>
                <p className="book-card-description">{book.shortDescription}</p>
                <div className="book-card-footer">
                    <button className="view-details-btn">
                        View Details
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BookCard;
