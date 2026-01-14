'use client';

import Header from '@/app/component/header';
import Footer from '@/app/component/footer';
import { useState } from 'react';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate form submission
        console.log('Form submitted:', formData);
        setSubmitted(true);
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
        setTimeout(() => setSubmitted(false), 5000);
    };

    const contactInfo = [
        {
            icon: '📍',
            title: 'Lokasi',
            detail: 'Jl. Merdeka No. 123, Jakarta, Indonesia'
        },
        {
            icon: '📞',
            title: 'Telepon',
            detail: '+62 812 3456 7890'
        },
        {
            icon: '✉️',
            title: 'Email',
            detail: 'info@webstore.com'
        },
        {
            icon: '⏰',
            title: 'Jam Operasional',
            detail: 'Senin - Jumat: 09:00 - 18:00'
        }
    ];

    return (
        <>
            <Header />

            {/* Hero Section */}
            <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 text-white py-16 lg:py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <h1 className="text-5xl font-extrabold tracking-tight">Hubungi Kami</h1>
                    <p className="mt-4 text-xl text-indigo-100">Kami siap membantu menjawab pertanyaan dan kebutuhan Anda</p>
                </div>
            </div>

            {/* Contact Info Section */}
            <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                    {contactInfo.map((info, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow border border-gray-100">
                            <div className="text-5xl mb-4">{info.icon}</div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">{info.title}</h3>
                            <p className="text-gray-600">{info.detail}</p>
                        </div>
                    ))}
                </div>

                {/* Contact Form Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Form */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Kirim Pesan</h2>

                        {submitted && (
                            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                                <p className="text-green-700 font-semibold">✓ Pesan Anda telah dikirim! Terima kasih.</p>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Nama Lengkap</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition"
                                    placeholder="Masukkan nama Anda"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition"
                                    placeholder="Masukkan email Anda"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Nomor Telepon</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition"
                                    placeholder="Masukkan nomor telepon"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Subjek</label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition"
                                    placeholder="Masukkan subjek pesan"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Pesan</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows="6"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition resize-none"
                                    placeholder="Tulis pesan Anda di sini..."
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors duration-200"
                            >
                                Kirim Pesan
                            </button>
                        </form>
                    </div>

                    {/* Right Section */}
                    <div className="space-y-8">
                        {/* FAQ Section */}
                        <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-8 rounded-2xl border border-indigo-100">
                            <h3 className="text-2xl font-bold text-gray-900 mb-6">Pertanyaan Umum</h3>
                            <div className="space-y-4">
                                <div>
                                    <h4 className="font-semibold text-gray-900 mb-2">Berapa lama waktu pengiriman?</h4>
                                    <p className="text-gray-600 text-sm">Pengiriman biasanya membutuhkan waktu 1-3 hari kerja tergantung lokasi Anda.</p>
                                </div>
                                <hr className="border-indigo-200" />
                                <div>
                                    <h4 className="font-semibold text-gray-900 mb-2">Bagaimana cara melacak pesanan?</h4>
                                    <p className="text-gray-600 text-sm">Anda dapat melacak pesanan melalui nomor tracking yang dikirim via email.</p>
                                </div>
                                <hr className="border-indigo-200" />
                                <div>
                                    <h4 className="font-semibold text-gray-900 mb-2">Apakah ada kebijakan pengembalian?</h4>
                                    <p className="text-gray-600 text-sm">Ya, kami menerima pengembalian dalam 30 hari jika produk tidak sesuai.</p>
                                </div>
                            </div>
                        </div>

                        {/* Map Section */}
                        <div className="bg-gray-100 rounded-2xl h-96 flex items-center justify-center border-2 border-gray-200">
                            <div className="text-center">
                                <div className="text-6xl mb-4">🗺️</div>
                                <p className="text-gray-600">Peta Lokasi</p>
                                <p className="text-sm text-gray-500 mt-2">Jakarta, Indonesia</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="bg-indigo-600 text-white py-12 lg:py-16">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold mb-4">Butuh Bantuan Lebih Lanjut?</h2>
                    <p className="text-lg text-indigo-100 mb-8">Tim customer service kami siap membantu Anda 24/7</p>
                    <button className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                        Chat Dengan Kami
                    </button>
                </div>
            </div>

            <Footer />
        </>
    );
}
