import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import gameService from '../services/gameService';
import { useAuth } from '../context/AuthContext';
import Spinner from '../components/common/Spinner';
import { toast } from 'react-hot-toast';

const GameDetailPage = () => {
    const { id } = useParams();
    const [game, setGame] = useState(null);
    const [loading, setLoading] = useState(true);
    const { isAdmin } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchGame = async () => {
            try {
                const res = await gameService.getGameById(id);
                setGame(res.data);
            } catch (err) {
                toast.error('Гру не знайдено');
                navigate('/games');
            } finally {
                setLoading(false);
            }
        };
        fetchGame();
    }, [id, navigate]);

    const handleDelete = async () => {
        if (!window.confirm('Видалити гру?')) return;
        try {
            await gameService.deleteGame(id);
            toast.success('Гру видалено');
            navigate('/games');
        } catch (err) {
            toast.error('Помилка видалення');
        }
    };

    if (loading) return <Spinner />;
    if (!game) return <div>Гру не знайдено</div>;

    return (
        <div className="container-custom py-8">
            <h1 className="page-title">{game.title}</h1>
            <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow">
                    <p><strong>Жанр:</strong> {game.genre?.join(', ')}</p>
                    <p><strong>Розробник:</strong> {game.developer || 'Невідомо'}</p>
                    <p><strong>Рік випуску:</strong> {game.releaseYear || 'Невідомо'}</p>
                    <p><strong>Середній рейтинг:</strong> {game.averageRating?.toFixed(1) || 'Немає оцінок'}</p>
                    <p className="mt-4"><strong>Опис:</strong> {game.description || 'Опис відсутній'}</p>
                    {isAdmin && (
                        <div className="mt-4 space-x-2">
                            <Link to={`/games/${id}/edit`} className="btn-secondary">Редагувати</Link>
                            <button onClick={handleDelete} className="btn-danger">Видалити</button>
                        </div>
                    )}
                </div>
            </div>
            <Link to="/games" className="text-blue-600 mt-4 inline-block">← Назад до списку</Link>
        </div>
    );
};
export default GameDetailPage;