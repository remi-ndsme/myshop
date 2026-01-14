import React from 'react';
import Header from '../component/header';

export default function SearchPage({ searchParams }) {
    const query = searchParams.q || '';

    return (
        <>
            <Header />
            <main className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold tracking-tight ">
                        Search Results
                    </h1>
                    {query && (
                        <p className="mt-2 text-lg text-gray-600">
                            Results for: <span className="font-semibold text-indigo-600">"{query}"</span>
                        </p>
                    )}
                </div>

                {/* result search */}
                <div className="space-y-6">
                    <div className="rounded-lg border border-gray-200 p-6 hover:shadow-lg transition">
                        <h3 className="text-xl font-semibold  ">Product 1: {query}</h3>
                        <p className="mt-2 text-gray-600">Sample product result matching your search query.</p>
                        <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                            View Details
                        </button>
                    </div>
                </div>

                {!query && (
                    <div className="mt-12 text-center">
                        <p className="text-lg text-gray-600">Use the search bar above to find products.</p>
                    </div>
                )}

            </main>
        </>
    );
}
