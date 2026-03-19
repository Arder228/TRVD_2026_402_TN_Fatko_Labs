import { useState, useEffect } from 'react';
import userService from '../services/userService';
import { toast } from 'react-hot-toast';
import Spinner from '../components/common/Spinner';

const AdminPage = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const res = await userService.getAllUsers();
            setUsers(res.data);
        } catch (err) {
            toast.error('Не вдалося завантажити користувачів');
        } finally {
            setLoading(false);
        }
    };

    const handleBlockToggle = async (user) => {
        try {
            if (user.isBlocked) {
                await userService.unblockUser(user.id);
                toast.success(`Користувача ${user.username} розблоковано`);
            } else {
                await userService.blockUser(user.id);
                toast.success(`Користувача ${user.username} заблоковано`);
            }
            fetchUsers();
        } catch (err) {
            toast.error('Помилка зміни статусу');
        }
    };

    if (loading) return <Spinner />;

    return (
        <div className="container-custom py-8">
            <h1 className="page-title">Адмін-панель</h1>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <table className="table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Ім'я</th>
                            <th>Email</th>
                            <th>Ролі</th>
                            <th>Статус</th>
                            <th>Дії</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id}>
                                <td className="font-mono text-xs">{user.id}</td>
                                <td>{user.username}</td>
                                <td>{user.email}</td>
                                <td>{user.roles?.join(', ')}</td>
                                <td>
                                    <span className={user.isBlocked ? 'badge-red' : 'badge-green'}>
                                        {user.isBlocked ? 'Заблокований' : 'Активний'}
                                    </span>
                                </td>
                                <td>
                                    {!user.roles?.includes('admin') && (
                                        <button
                                            onClick={() => handleBlockToggle(user)}
                                            className={`btn-sm ${user.isBlocked ? 'btn-success' : 'btn-danger'}`}
                                        >
                                            {user.isBlocked ? 'Розблокувати' : 'Заблокувати'}
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminPage;