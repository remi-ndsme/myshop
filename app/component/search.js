'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Search() {
    const [query, setQuery] = useState('');
    const router = useRouter();

    const handleSearch = (e) => {
        e.preventDefault();
        if (query.trim()) {
            router.push(`/search?q=${encodeURIComponent(query)}`);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSearch(e);
        }
    };

    return (
        <div className="flex rounded-full overflow-hidden">
            <form onSubmit={handleSearch} className="flex w-full items-center">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Search..."
                    className="w-full px-4 py-2 rounded-sm bg-zinc-100 dark:bg-gray-900 dark:bg-slate-800 dark:text-gray-100 focus:outline-none focus:transition text-sm font-medium"
                />
                <button
                    type="submit"
                    className="px-4 py-2 dark:text-white rounded-sm hover:bg-indigo-700 hover:text-white dark:hover:bg-indigo-700 transition text-sm font-semibold"
                >
                    <i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
                </button>
            </form>
        </div>
    );
}
