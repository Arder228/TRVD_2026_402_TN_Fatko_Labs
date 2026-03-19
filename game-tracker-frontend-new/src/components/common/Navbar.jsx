import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
    const { user, isAuthenticated, logout } = useAuth();

    return (
        <nav className="bg-gray-800 text-white p-4">
            <div className="container-custom flex justify-between items-center">
                <Link to="/" className="text-xl font-bold">GameTracker</Link>
                <div className="space-x-4">
                    <Link to="/games" className="hover:text-gray-300">Ігри</Link>
                    {isAuthenticated ? (
                        <>
                            {user?.roles?.includes('admin') && (
                                <Link to="/admin" className="hover:text-gray-300">Адмін</Link>
                            )}
                            <Link to="/profile" className="hover:text-gray-300">{user?.username}</Link>
                            <button onClick={logout} className="hover:text-gray-300">Вихід</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="hover:text-gray-300">Вхід</Link>
                            <Link to="/register" className="hover:text-gray-300">Реєстрація</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};
export default Navbar;