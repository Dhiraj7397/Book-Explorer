import { useParams, useNavigate } from 'react-router-dom';
import { books } from '../data/books';
import { ArrowLeft, Type, Moon, Sun } from 'lucide-react';
import { useState } from 'react';

const Reader = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [darkMode, setDarkMode] = useState(false);
    const [fontSize, setFontSize] = useState(18);

    const book = books.find(b => b.id === id);

    if (!book) {
        return <div className="loading-state">Book not found</div>;
    }

    // Dummy book content
    const dummyParagraphs = [
        "The stars were beginning to come out, and the air was getting cool. I felt a strange sense of anticipation, as if something momentous was about to happen. The library had always been my sanctuary, but today it felt different, charged with an energy I couldn't quite explain.",
        "I reached for the shelf, my fingers brushing against the worn leather spines. Each book was a world, a life, a possibility. I had spent years reading about other people's adventures, never quite brave enough to embark on my own. But as I opened the heavy volume in my hands, I realized that the greatest story was the one I was still writing.",
        "The silence of the room was absolute, yet it seemed to hum with the voices of a thousand authors. I began to read, the words flowing across the page like a river. Time seemed to stand still, and the walls of the library faded away, replaced by the vast expanse of my own imagination.",
        "In that moment, I understood that the search for meaning was not about finding answers, but about asking the right questions. The books surrounding me were not just containers of knowledge; they were mirrors reflecting the infinite facets of the human experience.",
        "As I turned the page, a soft breeze fluttered through the open window, carrying the scent of jasmine and the distant sound of the sea. I smiled, feeling a profound sense of peace. The journey ahead might be uncertain, but I was no longer afraid. For I knew that as long as I had a book in my hand and curiosity in my heart, I would never truly be alone."
    ];

    return (
        <div className={`reader-page ${darkMode ? 'dark-mode' : ''}`}>
            <nav className="reader-nav">
                <button onClick={() => navigate(-1)} className="reader-back">
                    <ArrowLeft size={20} />
                    Exit Reader
                </button>
                <div className="reader-title">{book.title}</div>
                <div className="reader-controls">
                    <button onClick={() => setFontSize(prev => Math.min(prev + 2, 30))} title="Increase Font">
                        <Type size={18} />+
                    </button>
                    <button onClick={() => setFontSize(prev => Math.max(prev - 2, 12))} title="Decrease Font">
                        <Type size={18} />-
                    </button>
                    <button onClick={() => setDarkMode(!darkMode)} title="Toggle Dark Mode">
                        {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                </div>
            </nav>

            <main className="reader-main" style={{ fontSize: `${fontSize}px` }}>
                <div className="reader-content">
                    <h1>{book.title}</h1>
                    <div className="reader-author">by {book.author}</div>
                    <hr className="reader-divider" />
                    {dummyParagraphs.map((p, i) => (
                        <p key={i}>{p}</p>
                    ))}
                    {dummyParagraphs.map((p, i) => (
                        <p key={i + 100}>{p}</p>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default Reader;
