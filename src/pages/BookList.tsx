import { useState, useEffect } from 'react';
import { books as allBooks } from '../data/books';
import BookCard from '../components/BookCard';
import { Search, Loader2 } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';

const BookList = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const { isFavorite } = useFavorites();
    const [filteredBooks, setFilteredBooks] = useState(allBooks);

    useEffect(() => {
        // Simulate API fetch
        const timer = setTimeout(() => {
            setLoading(false);
        }, 800);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        const results = allBooks
            .filter(book =>
                book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                book.author.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .sort((a, b) => {
                const aFav = isFavorite(a.id);
                const bFav = isFavorite(b.id);
                if (aFav && !bFav) return -1;
                if (!aFav && bFav) return 1;
                return 0;
            });
        setFilteredBooks(results);
    }, [searchTerm, isFavorite]);

    return (
        <div className="book-list-page">
            <header className="page-header">
                <h1>Discover Books</h1>
                <div className="search-container">
                    <Search size={20} className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search by title or author..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </header>

            {loading ? (
                <div className="loading-state">
                    <Loader2 className="animate-spin" size={48} />
                    <p>Loading your collection...</p>
                </div>
            ) : (
                <div className="books-grid-container">
                    {filteredBooks.length > 0 ? (
                        <div className="books-grid">
                            {filteredBooks.map(book => (
                                <BookCard key={book.id} book={book} />
                            ))}
                        </div>
                    ) : (
                        <div className="no-results">
                            <p>No books found matching your search.</p>
                            <button onClick={() => setSearchTerm('')} className="clear-search-btn">Clear Search</button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default BookList;
