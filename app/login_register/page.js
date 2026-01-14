'use client';

import Header from '@/app/component/header';
import Footer from '@/app/component/footer';
import { useState } from 'react';

export default function LoginRegister() {
    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [loginForm, setLoginForm] = useState({
        email: '',
        password: ''
    });

    const [registerForm, setRegisterForm] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const [loginErrors, setLoginErrors] = useState({});
    const [registerErrors, setRegisterErrors] = useState({});
    const [successMessage, setSuccessMessage] = useState('');

    const handleLoginChange = (e) => {
        const { name, value } = e.target;
        setLoginForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleRegisterChange = (e) => {
        const { name, value } = e.target;
        setRegisterForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const validateLogin = () => {
        const errors = {};
        if (!loginForm.email) errors.email = 'Email harus diisi';
        if (!loginForm.password) errors.password = 'Password harus diisi';
        if (loginForm.email && !loginForm.email.includes('@')) {
            errors.email = 'Format email tidak valid';
        }
        return errors;
    };

    const validateRegister = () => {
        const errors = {};
        if (!registerForm.name) errors.name = 'Nama harus diisi';
        if (!registerForm.email) errors.email = 'Email harus diisi';
        if (!registerForm.password) errors.password = 'Password harus diisi';
        if (!registerForm.confirmPassword) errors.confirmPassword = 'Konfirmasi password harus diisi';
        
        if (registerForm.email && !registerForm.email.includes('@')) {
            errors.email = 'Format email tidak valid';
        }
        if (registerForm.password && registerForm.password.length < 6) {
            errors.password = 'Password minimal 6 karakter';
        }
        if (registerForm.password !== registerForm.confirmPassword) {
            errors.confirmPassword = 'Password tidak cocok';
        }
        return errors;
    };

    const handleLoginSubmit = (e) => {
        e.preventDefault();
        const errors = validateLogin();
        
        if (Object.keys(errors).length > 0) {
            setLoginErrors(errors);
        } else {
            setLoginErrors({});
            setSuccessMessage('Login berhasil! Selamat datang!');
            setTimeout(() => {
                setSuccessMessage('');
                setLoginForm({ email: '', password: '' });
            }, 3000);
        }
    };

    const handleRegisterSubmit = (e) => {
        e.preventDefault();
        const errors = validateRegister();
        
        if (Object.keys(errors).length > 0) {
            setRegisterErrors(errors);
        } else {
            setRegisterErrors({});
            setSuccessMessage('Pendaftaran berhasil! Silakan login dengan akun Anda.');
            setTimeout(() => {
                setSuccessMessage('');
                setIsLogin(true);
                setRegisterForm({ name: '', email: '', password: '', confirmPassword: '' });
            }, 3000);
        }
    };

    return (
        <>
            <Header />

            {/* Hero Section */}
            <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 text-white py-12 lg:py-16">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <h1 className="text-4xl font-extrabold tracking-tight">
                        {isLogin ? 'Login' : 'Daftar Akun'}
                    </h1>
                    <p className="mt-2 text-lg text-indigo-100">
                        {isLogin ? 'Masuk ke akun Anda untuk melanjutkan berbelanja' : 'Buat akun baru untuk memulai perjalanan belanja Anda'}
                    </p>
                </div>
            </div>

            {/* Main Content */}
            <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Form Section */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                        {/* Tab Toggle */}
                        <div className="flex gap-4 mb-8">
                            <button
                                onClick={() => {
                                    setIsLogin(true);
                                    setLoginErrors({});
                                    setRegisterErrors({});
                                    setSuccessMessage('');
                                }}
                                className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                                    isLogin
                                        ? 'bg-indigo-600 text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                            >
                                <i className="fas fa-sign-in-alt mr-2" aria-hidden="true"></i>
                                Login
                            </button>
                            <button
                                onClick={() => {
                                    setIsLogin(false);
                                    setLoginErrors({});
                                    setRegisterErrors({});
                                    setSuccessMessage('');
                                }}
                                className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                                    !isLogin
                                        ? 'bg-indigo-600 text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                            >
                                <i className="fas fa-user-plus mr-2" aria-hidden="true"></i>
                                Daftar
                            </button>
                        </div>

                        {/* Success Message */}
                        {successMessage && (
                            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
                                <i className="fas fa-check-circle text-green-600 mt-1" aria-hidden="true"></i>
                                <p className="text-green-700 font-semibold">{successMessage}</p>
                            </div>
                        )}

                        {/* Login Form */}
                        {isLogin && (
                            <form onSubmit={handleLoginSubmit} className="space-y-5">
                                {/* Email */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                                        <i className="fas fa-envelope mr-2 text-indigo-600" aria-hidden="true"></i>
                                        Email atau Username
                                    </label>
                                    <input
                                        type="text"
                                        name="email"
                                        value={loginForm.email}
                                        onChange={handleLoginChange}
                                        placeholder="Masukkan email atau username"
                                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition ${
                                            loginErrors.email ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                    />
                                    {loginErrors.email && (
                                        <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                                            <i className="fas fa-exclamation-circle" aria-hidden="true"></i>
                                            {loginErrors.email}
                                        </p>
                                    )}
                                </div>

                                {/* Password */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                                        <i className="fas fa-lock mr-2 text-indigo-600" aria-hidden="true"></i>
                                        Password
                                    </label>
                                    <div className="relative">
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            name="password"
                                            value={loginForm.password}
                                            onChange={handleLoginChange}
                                            placeholder="Masukkan password"
                                            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition ${
                                                loginErrors.password ? 'border-red-500' : 'border-gray-300'
                                            }`}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-4 top-3 text-gray-500 hover:text-gray-700"
                                        >
                                            <i className={`fas fa-${showPassword ? 'eye-slash' : 'eye'}`} aria-hidden="true"></i>
                                        </button>
                                    </div>
                                    {loginErrors.password && (
                                        <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                                            <i className="fas fa-exclamation-circle" aria-hidden="true"></i>
                                            {loginErrors.password}
                                        </p>
                                    )}
                                </div>

                                {/* Remember & Forgot */}
                                <div className="flex items-center justify-between">
                                    <label className="flex items-center gap-2 text-gray-700">
                                        <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
                                        Ingat saya
                                    </label>
                                    <a href="#" className="text-indigo-600 hover:text-indigo-700 font-semibold text-sm">
                                        Lupa password?
                                    </a>
                                </div>

                                {/* Login Button */}
                                <button
                                    type="submit"
                                    className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
                                >
                                    <i className="fas fa-sign-in-alt mr-2" aria-hidden="true"></i>
                                    Masuk
                                </button>
                            </form>
                        )}

                        {/* Register Form */}
                        {!isLogin && (
                            <form onSubmit={handleRegisterSubmit} className="space-y-5">
                                {/* Name */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                                        <i className="fas fa-user mr-2 text-indigo-600" aria-hidden="true"></i>
                                        Nama Lengkap
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={registerForm.name}
                                        onChange={handleRegisterChange}
                                        placeholder="Masukkan nama lengkap"
                                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition ${
                                            registerErrors.name ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                    />
                                    {registerErrors.name && (
                                        <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                                            <i className="fas fa-exclamation-circle" aria-hidden="true"></i>
                                            {registerErrors.name}
                                        </p>
                                    )}
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                                        <i className="fas fa-envelope mr-2 text-indigo-600" aria-hidden="true"></i>
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={registerForm.email}
                                        onChange={handleRegisterChange}
                                        placeholder="Masukkan email"
                                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition ${
                                            registerErrors.email ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                    />
                                    {registerErrors.email && (
                                        <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                                            <i className="fas fa-exclamation-circle" aria-hidden="true"></i>
                                            {registerErrors.email}
                                        </p>
                                    )}
                                </div>

                                {/* Password */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                                        <i className="fas fa-lock mr-2 text-indigo-600"></i>
                                        Password
                                    </label>
                                    <div className="relative">
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            name="password"
                                            value={registerForm.password}
                                            onChange={handleRegisterChange}
                                            placeholder="Minimal 6 karakter"
                                            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition ${
                                                registerErrors.password ? 'border-red-500' : 'border-gray-300'
                                            }`}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-4 top-3 text-gray-500 hover:text-gray-700"
                                        >
                                            <i className={`fas fa-${showPassword ? 'eye-slash' : 'eye'}`} aria-hidden="true"></i>
                                        </button>
                                    </div>
                                    {registerErrors.password && (
                                        <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                                            <i className="fas fa-exclamation-circle" aria-hidden="true"></i>
                                            {registerErrors.password}
                                        </p>
                                    )}
                                </div>

                                {/* Confirm Password */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                                        <i className="fas fa-lock mr-2 text-indigo-600" aria-hidden="true"></i>
                                        Konfirmasi Password
                                    </label>
                                    <div className="relative">
                                        <input
                                            type={showConfirmPassword ? 'text' : 'password'}
                                            name="confirmPassword"
                                            value={registerForm.confirmPassword}
                                            onChange={handleRegisterChange}
                                            placeholder="Ulangi password"
                                            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition ${
                                                registerErrors.confirmPassword ? 'border-red-500' : 'border-gray-300'
                                            }`}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            className="absolute right-4 top-3 text-gray-500 hover:text-gray-700"
                                        >
                                            <i className={`fas fa-${showConfirmPassword ? 'eye-slash' : 'eye'}`} aria-hidden="true"></i>
                                        </button>
                                    </div>
                                    {registerErrors.confirmPassword && (
                                        <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                                            <i className="fas fa-exclamation-circle" aria-hidden="true"></i>
                                            {registerErrors.confirmPassword}
                                        </p>
                                    )}
                                </div>

                                {/* Terms */}
                                <label className="flex items-start gap-3 text-gray-700">
                                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 mt-1" />
                                    <span className="text-sm">
                                        Saya setuju dengan <a href="#" className="text-indigo-600 hover:underline font-semibold">Syarat & Ketentuan</a>
                                    </span>
                                </label>

                                {/* Register Button */}
                                <button
                                    type="submit"
                                    className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
                                >
                                    <i className="fas fa-user-plus mr-2" aria-hidden="true"></i>
                                    Daftar Akun
                                </button>
                            </form>
                        )}

                        {/* Social Login */}
                        <div className="mt-8">
                            <div className="relative mb-6">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-gray-300"></div>
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className="px-2 bg-white text-gray-500">atau</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <button className="border-2 border-gray-300 rounded-lg py-3 hover:border-indigo-600 hover:bg-indigo-50 transition-all font-semibold text-gray-700 hover:text-indigo-600">
                                    <i className="fab fa-google mr-2" aria-hidden="true"></i>
                                    Google
                                </button>
                                <button className="border-2 border-gray-300 rounded-lg py-3 hover:border-indigo-600 hover:bg-indigo-50 transition-all font-semibold text-gray-700 hover:text-indigo-600">
                                    <i className="fab fa-facebook mr-2" aria-hidden="true"></i>
                                    Facebook
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Side Section */}
                    <div className="hidden lg:block">
                        <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-12 border border-indigo-100">
                            <h3 className="text-2xl font-bold text-gray-900 mb-8">Keuntungan Berbelanja Dengan Kami</h3>
                            
                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="flex-shrink-0">
                                        <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-indigo-600 text-white text-lg">
                                            <i className="fas fa-rocket" aria-hidden="true"></i>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-semibold text-gray-900 mb-1">Pengiriman Cepat</h4>
                                        <p className="text-gray-600 text-sm">Produk sampai dalam 1-3 hari kerja</p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="flex-shrink-0">
                                        <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-indigo-600 text-white text-lg">
                                            <i className="fas fa-shield-alt" aria-hidden="true"></i>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-semibold text-gray-900 mb-1">Belanja Aman</h4>
                                        <p className="text-gray-600 text-sm">Transaksi terenkripsi dan terjamin</p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="flex-shrink-0">
                                        <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-indigo-600 text-white text-lg">
                                            <i className="fas fa-undo" aria-hidden="true"></i>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-semibold text-gray-900 mb-1">Garansi Uang Kembali</h4>
                                        <p className="text-gray-600 text-sm">Tidak puas? Uang kembali 100%</p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="flex-shrink-0">
                                        <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-indigo-600 text-white text-lg">
                                            <i className="fas fa-headset" aria-hidden="true"></i>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-semibold text-gray-900 mb-1">Customer Service 24/7</h4>
                                        <p className="text-gray-600 text-sm">Kami siap membantu kapan saja</p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="flex-shrink-0">
                                        <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-indigo-600 text-white text-lg">
                                            <i className="fas fa-gift" aria-hidden="true"></i>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-semibold text-gray-900 mb-1">Bonus Poin & Promo</h4>
                                        <p className="text-gray-600 text-sm">Dapatkan diskon eksklusif untuk member</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12 pt-8 border-t border-indigo-200">
                                <p className="text-gray-600 text-center text-sm">
                                    <i className="fas fa-star text-yellow-400 mr-1" aria-hidden="true"></i>
                                    Dipercaya oleh lebih dari 50.000 pelanggan
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
}
