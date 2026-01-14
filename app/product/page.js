'use client';

import Header from '@/app/component/header';
import Items from '@/app/component/items';
import Footer from '@/app/component/footer';
import { useState } from 'react';

export default function Product() {
    const [selectedCategory, setSelectedCategory] = useState('all');

    const categories = [
        { id: 'all', name: 'Semua Produk' },
        { id: 'food', name: 'Makanan' },
        { id: 'drink', name: 'Minuman' },
        { id: 'snack', name: 'Cemilan' }
    ];

    return (
        <>
            <Header />

            {/* Main Content */}
            <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">

                {/* Filter Section */}
                <div className="mb-12">
                    <div className="flex items-center flex-wrap gap-2">
                        <svg className="w-6 h-6 text-indigo-600 mx-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 003 16.382V5.618a1 1 0 011.553-.894L9 7m0 13l6.553 3.276A1 1 0 0017 20.382V9.618a1 1 0 00-1.553-.894L9 11m0 0l6-3.618m0 0l5.447-2.724A1 1 0 0121 5.618v10.764a1 1 0 01-1.553.894L15 14" />
                        </svg>
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setSelectedCategory(cat.id)}
                                className={`px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${selectedCategory === cat.id
                                    ? 'bg-indigo-600 text-white shadow-lg'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Products Grid */}
                <div>
                    <h2 className="text-2xl font-bold">
                        {categories.find(c => c.id === selectedCategory)?.name}
                    </h2>
                    <p className="text-gray-600 mb-8">all Produk</p>
                    <Items />
                </div>

            </div>

            <Footer />
        </>
    );
}   