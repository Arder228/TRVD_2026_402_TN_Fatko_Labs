import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import gameService from '../services/gameService';
import GameCard from '../components/games/GameCard';
import Spinner from '../components/common/Spinner';
import Pagination from '../components/common/Pagination';
import { toast } from 'react-hot-toast';

const GamesPage = () => {
    const [games, setGames] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [search, setSearch] = useState('');
    const [filters, setFilters] = useState({});
    const { isAdmin } = useAuth();

    const fetchGames = async () => {
        setLoading(true);
        try {
            const params = {
                page,
                limit: 9,
                search,
                ...filters
            };
            const res = await gameService.getGames(params);

            const data = res.data;

            if (data.games) {
                setGames(data.games);
                setTotalPages(data.totalPages || 1);
            }

            else if (Array.isArray(data)) {
                setGames(data);
                setTotalPages(1);
            }
        } catch (err) {
            toast.error('Не вдалося завантажити ігри');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchGames();
    }, [page, search, filters]);

    const handleSearch = (e) => {
        e.preventDefault();
        setPage(1);
        fetchGames();
    };

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
        setPage(1);
    };

    return (
        <div className="container-custom py-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <h1 className="page-title mb-0">Каталог ігор</h1>
                {isAdmin && (
                    <Link to="/games/new" className="btn-primary whitespace-nowrap">
                        + Додати гру
                    </Link>
                )}
            </div>

            <form onSubmit={handleSearch} className="mb-4 flex flex-col sm:flex-row gap-2">
                <input
                    type="text"
                    placeholder="Пошук за назвою..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="input flex-1"
                />
                <button type="submit" className="btn-primary">
                    Пошук
                </button>
            </form>

            <div className="mb-4 flex flex-wrap gap-2">
                <select
                    onChange={(e) => handleFilterChange('genre', e.target.value)}
                    value={filters.genre || ''}
                    className="input w-auto"
                >
                    <option value="">Всі жанри</option>
                    <option value="RPG">RPG</option>
                    <option value="Action">Action</option>
                    <option value="Adventure">Adventure</option>
                </select>
                <input
                    type="number"
                    placeholder="Мін. рейтинг"
                    onChange={(e) => handleFilterChange('minRating', e.target.value)}
                    value={filters.minRating || ''}
                    className="input w-32"
                    min="0"
                    max="10"
                />
            </div>

            {loading ? (
                <Spinner />
            ) : (
                <>
                    {games.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-gray-500 text-lg">Ігри не знайдено</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {games.map((game) => (
                                <GameCard key={game.id} game={game} />
                            ))}
                        </div>
                    )}

                    {totalPages > 1 && (
                        <Pagination
                            currentPage={page}
                            totalPages={totalPages}
                            onPageChange={setPage}
                        />
                    )}
                </>
            )}
        </div>
    );
};

export default GamesPage;