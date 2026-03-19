import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import gameService from '../../services/gameService';
import { toast } from 'react-hot-toast';

const GameForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditing = !!id;

    const [formData, setFormData] = useState({
        title: '',
        genre: [],
        releaseYear: '',
        developer: '',
        description: '',
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isEditing) {
            const fetchGame = async () => {
                try {
                    const res = await gameService.getGameById(id);
                    const game = res.data;
                    setFormData({
                        title: game.title || '',
                        genre: game.genre || [],
                        releaseYear: game.releaseYear || '',
                        developer: game.developer || '',
                        description: game.description || '',
                    });
                } catch (err) {
                    toast.error('Не вдалося завантажити гру');
                    navigate('/games');
                }
            };
            fetchGame();
        }
    }, [id, isEditing, navigate]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleGenreChange = (e) => {
        const genres = e.target.value.split(',').map(g => g.trim());
        setFormData({ ...formData, genre: genres });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (isEditing) {
                await gameService.updateGame(id, formData);
                toast.success('Гру оновлено');
            } else {
                await gameService.createGame(formData);
                toast.success('Гру створено');
            }
            navigate('/games');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Помилка збереження');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-lg mx-auto mt-10">
            <h2 className="page-title">{isEditing ? 'Редагувати гру' : 'Додати нову гру'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="form-label">Назва *</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                        className="input"
                    />
                </div>
                <div>
                    <label className="form-label">Жанри (через кому) *</label>
                    <input
                        type="text"
                        value={formData.genre.join(', ')}
                        onChange={handleGenreChange}
                        required
                        className="input"
                    />
                </div>
                <div>
                    <label className="form-label">Рік випуску</label>
                    <input
                        type="number"
                        name="releaseYear"
                        value={formData.releaseYear}
                        onChange={handleChange}
                        className="input"
                    />
                </div>
                <div>
                    <label className="form-label">Розробник</label>
                    <input
                        type="text"
                        name="developer"
                        value={formData.developer}
                        onChange={handleChange}
                        className="input"
                    />
                </div>
                <div>
                    <label className="form-label">Опис</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows="4"
                        className="input"
                    />
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full">
                    {loading ? 'Збереження...' : (isEditing ? 'Оновити' : 'Створити')}
                </button>
            </form>
        </div>
    );
};
export default GameForm;