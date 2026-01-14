'use client';

import Header from '@/app/component/header';
import Footer from '@/app/component/footer';
import { useState } from 'react';
import Link from 'next/link';

export default function Cart() {
    const [cartItems, setCartItems] = useState([
        {
            id: 1,
            title: 'Makanan & Minuman',
            price: 12000,
            quantity: 2,
            img: 'https://i.pinimg.com/1200x/ef/a7/27/efa727a3e6cd732e81084406ea7e7e71.jpg',
        },
        {
            id: 2,
            title: 'Makanan & Minuman',
            price: 12000,
            quantity: 1,
            img: 'https://i.pinimg.com/1200x/ef/a7/27/efa727a3e6cd732e81084406ea7e7e71.jpg',
        },
    ]);

    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [selectedPayment, setSelectedPayment] = useState(null);
    const [paymentSuccess, setPaymentSuccess] = useState(false);

    const updateQuantity = (id, quantity) => {
        if (quantity <= 0) {
            removeItem(id);
        } else {
            setCartItems(cartItems.map(item =>
                item.id === id ? { ...item, quantity } : item
            ));
        }
    };

    const removeItem = (id) => {
        setCartItems(cartItems.filter(item => item.id !== id));
    };

    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = Math.round(subtotal * 0.1);
    const shipping = subtotal > 100000 ? 0 : 10000;
    const total = subtotal + tax + shipping;

    const paymentMethods = [
        {
            id: 'gopay',
            name: 'GoPay',
            icon: '🏦',
            description: 'Transfer melalui aplikasi GoPay',
            info: 'Proses instan, biaya admin Rp 0'
        },
        {
            id: 'dana',
            name: 'DANA',
            icon: '💳',
            description: 'Transfer melalui aplikasi DANA',
            info: 'Proses instan, biaya admin Rp 0'
        },
        {
            id: 'bank',
            name: 'Transfer Bank',
            icon: '🏪',
            description: 'Transfer dari rekening bank Anda',
            info: 'Bank Indonesia, BCA, Mandiri, BRI'
        }
    ];

    const handlePayment = (method) => {
        setSelectedPayment(method);
        // Simulate payment processing
        setTimeout(() => {
            setPaymentSuccess(true);
            setTimeout(() => {
                setShowPaymentModal(false);
                setPaymentSuccess(false);
                setSelectedPayment(null);
            }, 3000);
        }, 2000);
    };

    const renderPaymentDetails = () => {
        if (!selectedPayment) return null;

        const bankDetails = {
            gopay: {
                number: '087123456789',
                name: 'Faisal Ahmad',
                amount: `Rp ${total.toLocaleString('id-ID')}`
            },
            dana: {
                number: '087123456789',
                name: 'Faisal Ahmad',
                amount: `Rp ${total.toLocaleString('id-ID')}`
            },
            bank: {
                number: '1234567890',
                bank: 'Bank Indonesia (BI)',
                name: 'Faisal Ahmad',
                amount: `Rp ${total.toLocaleString('id-ID')}`
            }
        };

        return bankDetails[selectedPayment.id];
    };

    return (
        <>
            <Header />

            {/* Hero Section */}
            <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 text-white py-12 lg:py-16">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <h1 className="text-4xl font-extrabold tracking-tight">Keranjang Belanja</h1>
                    <p className="mt-2 text-lg text-indigo-100">Periksa dan selesaikan pembelian Anda</p>
                </div>
            </div>

            {/* Main Content */}
            <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
                {cartItems.length > 0 ? (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Cart Items */}
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                                <div className="bg-gray-50 px-6 py-4 border-b border-gray-100">
                                    <h2 className="text-lg font-semibold text-gray-900">
                                        Produk ({cartItems.length})
                                    </h2>
                                </div>

                                <div className="divide-y divide-gray-100">
                                    {cartItems.map((item) => (
                                        <div key={item.id} className="p-6 hover:bg-gray-50 transition-colors">
                                            <div className="flex gap-6">
                                                {/* Product Image */}
                                                <div className="flex-shrink-0">
                                                    <img
                                                        src={item.img}
                                                        alt={item.title}
                                                        className="w-24 h-24 object-cover rounded-lg"
                                                    />
                                                </div>

                                                {/* Product Details */}
                                                <div className="flex-grow">
                                                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                                        {item.title}
                                                    </h3>
                                                    <p className="text-indigo-600 font-semibold text-lg mb-4">
                                                        Rp {item.price.toLocaleString('id-ID')}
                                                    </p>

                                                    {/* Quantity Controls */}
                                                    <div className="flex items-center gap-4">
                                                        <div className="flex items-center border border-gray-300 rounded-lg">
                                                            <button
                                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                                className="px-3 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
                                                            >
                                                                <i className="fas fa-minus text-sm" aria-hidden="true"></i>
                                                            </button>
                                                            <span className="px-4 py-2 font-semibold text-gray-900">
                                                                {item.quantity}
                                                            </span>
                                                            <button
                                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                                className="px-3 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
                                                            >
                                                                <i className="fas fa-plus text-sm" aria-hidden="true"></i>
                                                            </button>
                                                        </div>

                                                        <button
                                                            onClick={() => removeItem(item.id)}
                                                            className="text-red-600 hover:text-red-700 font-semibold transition-colors ml-auto"
                                                        >
                                                            <i className="fas fa-trash mr-2" aria-hidden="true"></i>
                                                            Hapus
                                                        </button>
                                                    </div>
                                                </div>

                                                {/* Price */}
                                                <div className="flex flex-col items-end justify-center">
                                                    <p className="text-lg font-bold text-gray-900">
                                                        Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Continue Shopping */}
                            <div className="mt-6">
                                <Link href="/product" className="inline-flex items-center text-indigo-600 hover:text-indigo-700 font-semibold transition-colors">
                                    <i className="fas fa-arrow-left mr-2" aria-hidden="true"></i>
                                    Lanjut Belanja
                                </Link>
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
                                <h2 className="text-xl font-bold text-gray-900 mb-6">Ringkasan Pesanan</h2>

                                <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                                    <div className="flex justify-between text-gray-700">
                                        <span>Subtotal</span>
                                        <span>Rp {subtotal.toLocaleString('id-ID')}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-700">
                                        <span>Pajak (10%)</span>
                                        <span>Rp {tax.toLocaleString('id-ID')}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-700">
                                        <span>Pengiriman</span>
                                        <span className={shipping === 0 ? 'text-green-600 font-semibold' : ''}>
                                            {shipping === 0 ? 'GRATIS' : `Rp ${shipping.toLocaleString('id-ID')}`}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center mb-6">
                                    <span className="text-lg font-bold text-gray-900">Total</span>
                                    <span className="text-2xl font-bold text-indigo-600">
                                        Rp {total.toLocaleString('id-ID')}
                                    </span>
                                </div>

                                {shipping === 0 && (
                                    <p className="text-sm text-green-600 font-semibold mb-4">
                                        <i className="fas fa-check-circle mr-1" aria-hidden="true"></i>
                                        Pengiriman Gratis!
                                    </p>
                                )}

                                <button 
                                    onClick={() => setShowPaymentModal(true)}
                                    className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors mb-3">
                                    <i className="fas fa-credit-card mr-2" aria-hidden="true"></i>
                                    Lanjut ke Pembayaran
                                </button>

                                <button className="w-full bg-gray-100 text-gray-900 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
                                    Simpan untuk Nanti
                                </button>

                                {/* Promo Code */}
                                <div className="mt-6 pt-6 border-t border-gray-200">
                                    <label className="block text-sm font-medium text-gray-900 mb-2">
                                        Kode Promo
                                    </label>
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            placeholder="Masukkan kode promo"
                                            className="flex-grow px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none"
                                        />
                                        <button className="px-4 py-2 bg-gray-100 text-gray-900 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
                                            Terapkan
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    // Empty Cart
                    <div className="text-center py-16">
                        <div className="text-8xl mb-6">🛒</div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-3">Keranjang Anda Kosong</h2>
                        <p className="text-gray-600 text-lg mb-8">Belum ada produk di keranjang Anda. Ayo mulai belanja!</p>
                        <Link href="/product" className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
                            <i className="fas fa-shopping-bag mr-2" aria-hidden="true"></i>
                            Mulai Belanja
                        </Link>
                    </div>
                )}
            </div>

            {/* Features */}
            {cartItems.length > 0 && (
                <div className="bg-gray-50 py-12">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="text-center">
                                <div className="text-4xl mb-3">✓</div>
                                <h3 className="font-semibold text-gray-900 mb-2">Belanja Aman</h3>
                                <p className="text-gray-600 text-sm">Pembayaran dijamin aman dan terpercaya</p>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl mb-3">🚚</div>
                                <h3 className="font-semibold text-gray-900 mb-2">Pengiriman Cepat</h3>
                                <p className="text-gray-600 text-sm">Gratis ongkos kirim untuk pembelian : Rp 100.000</p>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl mb-3">↩️</div>
                                <h3 className="font-semibold text-gray-900 mb-2">Garansi Uang Kembali</h3>
                                <p className="text-gray-600 text-sm">Bisa dikembalikan dalam 30 hari</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Payment Modal */}
            {showPaymentModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-96 overflow-y-auto">
                        {/* Modal Header */}
                        <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 text-white p-6 flex items-center justify-between sticky top-0">
                            <h3 className="text-2xl font-bold">Pilih Metode Pembayaran</h3>
                            <button
                                onClick={() => {
                                    setShowPaymentModal(false);
                                    setSelectedPayment(null);
                                }}
                                className="text-2xl hover:text-indigo-200 transition-colors"
                            >
                                <i className="fas fa-times"></i>
                            </button>
                        </div>

                        {/* Modal Body */}
                        {!selectedPayment ? (
                            <div className="p-6 space-y-4">
                                {paymentMethods.map((method) => (
                                    <button
                                        key={method.id}
                                        onClick={() => handlePayment(method)}
                                        className="w-full border-2 border-gray-200 rounded-xl p-4 hover:border-indigo-600 hover:bg-indigo-50 transition-all text-left group"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="text-4xl">{method.icon}</div>
                                            <div className="flex-grow">
                                                <h4 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600">
                                                    {method.name}
                                                </h4>
                                                <p className="text-sm text-gray-600">{method.description}</p>
                                                <p className="text-xs text-gray-500 mt-1">{method.info}</p>
                                            </div>
                                            <div className="text-indigo-600 group-hover:scale-110 transition-transform">
                                                <i className="fas fa-chevron-right text-xl"></i>
                                            </div>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        ) : (
                            /* Payment Details Screen */
                            <div className="p-6">
                                {!paymentSuccess ? (
                                    <div>
                                        <div className="mb-6">
                                            <button
                                                onClick={() => setSelectedPayment(null)}
                                                className="text-indigo-600 hover:text-indigo-700 font-semibold flex items-center gap-2"
                                            >
                                                <i className="fas fa-arrow-left"></i>
                                                Kembali
                                            </button>
                                        </div>

                                        <div className="text-center mb-8">
                                            <div className="text-6xl mb-4">{selectedPayment.icon}</div>
                                            <h4 className="text-2xl font-bold text-gray-900 mb-2">
                                                {selectedPayment.name}
                                            </h4>
                                            <div className="bg-indigo-50 rounded-xl p-6 mb-6">
                                                <p className="text-sm text-gray-600 mb-2">Jumlah Pembayaran</p>
                                                <p className="text-3xl font-bold text-indigo-600">
                                                    Rp {total.toLocaleString('id-ID')}
                                                </p>
                                            </div>
                                        </div>

                                        {selectedPayment.id === 'gopay' && (
                                            <div className="space-y-4">
                                                <div className="bg-gray-50 rounded-xl p-4">
                                                    <p className="text-sm text-gray-600 mb-2">Nomor GoPay</p>
                                                    <p className="text-lg font-bold text-gray-900">{renderPaymentDetails().number}</p>
                                                </div>
                                                <div className="bg-gray-50 rounded-xl p-4">
                                                    <p className="text-sm text-gray-600 mb-2">Atas Nama</p>
                                                    <p className="text-lg font-bold text-gray-900">{renderPaymentDetails().name}</p>
                                                </div>
                                                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3">
                                                    <i className="fas fa-info-circle text-blue-600 mt-1"></i>
                                                    <div>
                                                        <p className="text-sm font-semibold text-blue-900 mb-1">Instruksi Pembayaran</p>
                                                        <p className="text-xs text-blue-800">
                                                            1. Buka aplikasi GoPay<br/>
                                                            2. Masukkan nomor di atas<br/>
                                                            3. Masukkan jumlah pembayaran<br/>
                                                            4. Konfirmasi pembayaran
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {selectedPayment.id === 'dana' && (
                                            <div className="space-y-4">
                                                <div className="bg-gray-50 rounded-xl p-4">
                                                    <p className="text-sm text-gray-600 mb-2">Nomor DANA</p>
                                                    <p className="text-lg font-bold text-gray-900">{renderPaymentDetails().number}</p>
                                                </div>
                                                <div className="bg-gray-50 rounded-xl p-4">
                                                    <p className="text-sm text-gray-600 mb-2">Atas Nama</p>
                                                    <p className="text-lg font-bold text-gray-900">{renderPaymentDetails().name}</p>
                                                </div>
                                                <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 flex items-start gap-3">
                                                    <i className="fas fa-info-circle text-purple-600 mt-1"></i>
                                                    <div>
                                                        <p className="text-sm font-semibold text-purple-900 mb-1">Instruksi Pembayaran</p>
                                                        <p className="text-xs text-purple-800">
                                                            1. Buka aplikasi DANA<br/>
                                                            2. Pilih Kirim Uang<br/>
                                                            3. Masukkan nomor penerima<br/>
                                                            4. Konfirmasi pembayaran
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {selectedPayment.id === 'bank' && (
                                            <div className="space-y-4">
                                                <div className="bg-gray-50 rounded-xl p-4">
                                                    <p className="text-sm text-gray-600 mb-2">Nomor Rekening</p>
                                                    <p className="text-lg font-bold text-gray-900">{renderPaymentDetails().number}</p>
                                                </div>
                                                <div className="bg-gray-50 rounded-xl p-4">
                                                    <p className="text-sm text-gray-600 mb-2">Bank</p>
                                                    <p className="text-lg font-bold text-gray-900">{renderPaymentDetails().bank}</p>
                                                </div>
                                                <div className="bg-gray-50 rounded-xl p-4">
                                                    <p className="text-sm text-gray-600 mb-2">Atas Nama</p>
                                                    <p className="text-lg font-bold text-gray-900">{renderPaymentDetails().name}</p>
                                                </div>
                                                <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-start gap-3">
                                                    <i className="fas fa-info-circle text-green-600 mt-1"></i>
                                                    <div>
                                                        <p className="text-sm font-semibold text-green-900 mb-1">Instruksi Pembayaran</p>
                                                        <p className="text-xs text-green-800">
                                                            1. Login ke aplikasi/website bank Anda<br/>
                                                            2. Pilih Transfer Antar Bank<br/>
                                                            3. Masukkan nomor rekening dan jumlah<br/>
                                                            4. Konfirmasi dengan PIN/password
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        <button
                                            onClick={() => handlePayment(selectedPayment)}
                                            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors mt-6"
                                        >
                                            <i className="fas fa-check mr-2"></i>
                                            Sudah Membayar
                                        </button>
                                    </div>
                                ) : (
                                    /* Success Screen */
                                    <div className="text-center py-8">
                                        <div className="text-6xl mb-4 animate-bounce">
                                            <i className="fas fa-check-circle text-green-500"></i>
                                        </div>
                                        <h3 className="text-2xl font-bold text-gray-900 mb-2">Pembayaran Berhasil!</h3>
                                        <p className="text-gray-600 mb-4">
                                            Terima kasih telah melakukan pembayaran sebesar
                                        </p>
                                        <p className="text-3xl font-bold text-green-600 mb-6">
                                            Rp {total.toLocaleString('id-ID')}
                                        </p>
                                        <p className="text-gray-500 text-sm">Pesanan Anda akan segera diproses...</p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            )}

            <Footer />
        </>
    );
}
