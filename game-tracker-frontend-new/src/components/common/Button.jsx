const Button = ({ children, variant = 'primary', ...props }) => {
    const variants = {
        primary: 'btn-primary',
        secondary: 'btn-secondary',
        danger: 'btn-danger',
    };
    return (
        <button className={variants[variant]} {...props}>
            {children}
        </button>
    );
};
export default Button;