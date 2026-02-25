import { useNavigate, Link } from 'react-router-dom';
import { BookOpen, LogOut } from 'lucide-react';

const Navbar = () => {
    const navigate = useNavigate();
    const isAuthenticated = !!localStorage.getItem('auth');

    const handleLogout = () => {
        localStorage.removeItem('auth');
        navigate('/login');
    };

    if (!isAuthenticated) return null;

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/books" className="navbar-logo">
                    <BookOpen size={24} />
                    <span>Book Explorer</span>
                </Link>
                <button onClick={handleLogout} className="logout-button">
                    <LogOut size={18} />
                    <span>Logout</span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
