import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

const RegisterPage = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [errors, setErrors] = useState({});
    const { register } = useAuth();
    const navigate = useNavigate();

    const validate = () => {
        const newErrors = {};
        if (!formData.username) newErrors.username = 'Ім’я обов’язкове';
        if (!formData.email) newErrors.email = 'Email обов’язковий';
        if (!formData.password) newErrors.password = 'Пароль обов’язковий';
        if (formData.password.length < 6) newErrors.password = 'Мінімум 6 символів';
        if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Паролі не співпадають';
        return newErrors;
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }
        try {
            await register(formData);
            navigate('/login');
        } catch (err) { }
    };

    return (
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] bg-gradient-to-br from-gray-50 to-gray-100 py-4">
            <div className="max-w-md w-full space-y-6 bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-gray-100">
                <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Реєстрація
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Ім'я користувача"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        error={errors.username}
                    />
                    <Input
                        label="Email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        error={errors.email}
                    />
                    <Input
                        label="Пароль"
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        error={errors.password}
                    />
                    <Input
                        label="Підтвердження пароля"
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        error={errors.confirmPassword}
                    />
                    <Button type="submit" variant="primary" className="w-full">Зареєструватися</Button>
                </form>
                <p className="text-center">
                    Вже маєте акаунт? <Link to="/login" className="text-blue-600">Увійти</Link>
                </p>
            </div>
        </div>
    );
};
export default RegisterPage;