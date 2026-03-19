import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import gameService from '../../services/gameService';
import { toast } from 'react-hot-toast';

const GameCard = ({ game, onDelete }) => {
    const { isAdmin } = useAuth();

    const handleDelete = async () => {
        if (!window.confirm('Видалити гру?')) return;
        try {
            await gameService.deleteGame(game.id);
            toast.success('Гру видалено');
            if (onDelete) onDelete(game.id);
        } catch (error) {
            toast.error('Не вдалося видалити гру');
        }
    };

    return (
        <div className="card p-4 fade-in">
            <h3 className="text-xl font-semibold mb-2">{game.title}</h3>
            <div className="flex flex-wrap gap-1 mb-2">
                {game.genre?.map(g => (
                    <span key={g} className="badge-blue">{g}</span>
                ))}
            </div>
            <p className="text-sm text-gray-600">Рейтинг: {game.averageRating?.toFixed(1) || 'N/A'}</p>
            <div className="mt-3 flex gap-2">
                <Link to={`/games/${game.id}`} className="text-blue-600 hover:underline">Деталі</Link>
                {isAdmin && (
                    <>
                        <Link to={`/games/${game.id}/edit`} className="text-green-600 hover:underline">Редагувати</Link>
                        <button onClick={handleDelete} className="text-red-600 hover:underline">Видалити</button>
                    </>
                )}
            </div>
        </div>
    );
};
export default GameCard;