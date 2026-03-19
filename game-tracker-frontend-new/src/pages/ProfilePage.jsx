import { useAuth } from '../context/AuthContext';

const ProfilePage = () => {
    const { user } = useAuth();
    return (
        <div className="container-custom py-8">
            <h1 className="page-title">Профіль користувача</h1>
            <div className="bg-white p-6 rounded-lg shadow max-w-md">
                <p><strong>Ім'я:</strong> {user?.username}</p>
                <p><strong>Email:</strong> {user?.email}</p>
                <p><strong>Ролі:</strong> {user?.roles?.join(', ')}</p>
            </div>
        </div>
    );
};
export default ProfilePage;