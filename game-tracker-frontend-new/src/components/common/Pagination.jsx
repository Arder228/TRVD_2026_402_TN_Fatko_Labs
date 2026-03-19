const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    // Не показуємо пагінацію, якщо тільки одна сторінка
    if (totalPages <= 1) return null;

    return (
        <div className="pagination">
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`pagination-item ${currentPage === 1 ? 'disabled' : ''}`}
            >
                ←
            </button>

            {pages.map((p) => (
                <button
                    key={p}
                    onClick={() => onPageChange(p)}
                    className={`pagination-item ${p === currentPage ? 'active' : ''}`}
                >
                    {p}
                </button>
            ))}

            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`pagination-item ${currentPage === totalPages ? 'disabled' : ''}`}
            >
                →
            </button>
        </div>
    );
};

export default Pagination;