const Input = ({ label, type = 'text', error, ...props }) => (
    <div className="mb-4">
        {label && <label className="form-label">{label}</label>}
        <input
            type={type}
            className={`input ${error ? 'border-red-500' : ''}`}
            {...props}
        />
        {error && <p className="form-error">{error}</p>}
    </div>
);
export default Input;