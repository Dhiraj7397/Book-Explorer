import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, User, Lock, AlertCircle } from 'lucide-react';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState('');
    const [validationErrors, setValidationErrors] = useState({ username: '', password: '' });

    const navigate = useNavigate();

    const validate = () => {
        let isValid = true;
        const errors = { username: '', password: '' };

        if (!username) {
            errors.username = 'Username is required';
            isValid = false;
        } else if (username.length < 3) {
            errors.username = 'Username must be at least 3 characters';
            isValid = false;
        }

        if (!password) {
            errors.password = 'Password is required';
            isValid = false;
        } else if (password.length < 6) {
            errors.password = 'Password must be at least 6 characters';
            isValid = false;
        }

        setValidationErrors(errors);
        return isValid;
    };

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!validate()) return;

        // Mock credentials check
        if (username === 'user' && password === 'pass123') {
            const authData = { username, lastLogin: new Date().toISOString() };

            if (rememberMe) {
                localStorage.setItem('auth', JSON.stringify(authData));
            } else {
                sessionStorage.setItem('auth', JSON.stringify(authData));
                // Also put in localStorage for ProtectedRoute simplicity as requested in requirements
                localStorage.setItem('auth', JSON.stringify(authData));
            }

            navigate('/books');
        } else {
            setError('Invalid username or password');
        }
    };

    return (
        <div className="login-page">
            <div className="login-container">
                <div className="login-header">
                    <div className="logo-circle">
                        <BookOpen size={32} />
                    </div>
                    <h1>Welcome Back</h1>
                    <p>Sign in to explore your library</p>
                </div>

                <form onSubmit={handleLogin} className="login-form">
                    {error && (
                        <div className="error-banner">
                            <AlertCircle size={18} />
                            <span>{error}</span>
                        </div>
                    )}

                    <div className="form-group">
                        <label htmlFor="username">Username</label>
                        <div className="input-with-icon">
                            <User size={18} className="input-icon" />
                            <input
                                id="username"
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Enter username"
                                className={validationErrors.username ? 'input-error' : ''}
                            />
                        </div>
                        {validationErrors.username && <span className="validation-message">{validationErrors.username}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <div className="input-with-icon">
                            <Lock size={18} className="input-icon" />
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter password"
                                className={validationErrors.password ? 'input-error' : ''}
                            />
                        </div>
                        {validationErrors.password && <span className="validation-message">{validationErrors.password}</span>}
                    </div>

                    <div className="form-options">
                        <label className="checkbox-container">
                            <input
                                type="checkbox"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                            />
                            <span className="checkmark"></span>
                            Remember Me
                        </label>
                    </div>

                    <button type="submit" className="login-button">
                        Sign In
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
