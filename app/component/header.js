'use client';

import Search from './search';
import { usePathname } from 'next/navigation';

export default function Header() {
    const pathname = usePathname();

    const isActive = (path) => {
        if (path === '/' && pathname === '/') return true;
        if (path !== '/' && pathname.startsWith(path)) return true;

        return false;
    };

    const navLinks = [
        { id: 'home', href: '/', label: 'Home' },
        { id: 'products', href: '/product', label: 'Products' },
        { id: 'features', href: '#', label: 'Features' },
        { id: 'contact', href: '/contact', label: 'Contact' },
    ];

    return (
        <header className="sticky top-0 z-50 bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-slate-700 transition-colors">
            <nav aria-label="Global" className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8">
                <div className="flex lg:flex-1">
                    <a href="/" className="-m-1.5 p-1.5">
                        <span className="sr-only">Your Company</span>
                        <img src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500" alt="" className="h-8 w-auto" />
                    </a>
                </div>
                <div className="flex lg:hidden">
                    <button type="button" command="show-modal" commandfor="mobile-menu" className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-600 dark:text-gray-400">
                        <span className="sr-only">Open main menu</span>
                        <i className="fas fa-bars text-xl" aria-hidden="true"></i>
                    </button>
                </div>
                <div className="hidden lg:flex lg:gap-x-12">
                    {navLinks.map((link) => (
                        <a
                            key={link.id}
                            href={link.href}
                            className={`text-sm/6 font-semibold transition-colors ${isActive(link.href)
                                ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600'
                                : 'text-gray-900 dark:text-gray-100 hover:text-indigo-600 dark:hover:text-indigo-400'
                                }`}
                        >
                            {link.label}
                        </a>
                    ))}
                </div>
                <div className="hidden lg:flex lg:flex-1 lg:justify-center lg:px-8">
                    <Search />
                </div>
                <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:items-center lg:gap-6">
                    <a href="/cart" className="text-sm/6 font-semibold text-gray-900 dark:text-gray-100 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                        <i className="fas fa-shopping-cart text-lg" aria-hidden="true"></i>
                    </a>
                    <a href="/login_register" className="text-sm/6 font-semibold text-gray-900 dark:text-gray-100 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Log in <span aria-hidden="true">&rarr;</span></a>
                </div>
            </nav>
            <dialog id="mobile-menu" className="backdrop:bg-transparent lg:hidden">
                <div tabIndex="0" className="fixed inset-0 focus:outline-none">
                    <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white dark:bg-zinc-900 p-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10 dark:sm:ring-slate-700/50">
                        <div className="flex items-center justify-between">
                            <a href="/" className="-m-1.5 p-1.5">
                                <span className="sr-only">Your Company</span>
                                <img src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500" alt="" className="h-8 w-auto" />
                            </a>
                            <button type="button" command="close" commandfor="mobile-menu" className="-m-2.5 rounded-md p-2.5 text-gray-600 dark:text-gray-400">
                                <span className="sr-only">Close menu</span>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" data-slot="icon" aria-hidden="true" className="size-6">
                                    <path d="M6 18 18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                        </div>
                        <div className="mt-6 flow-root">
                            <div className="mb-6 pb-6 border-b border-gray-200 dark:border-slate-700">
                                <Search />
                            </div>
                            <div className="-my-6 divide-y divide-gray-200 dark:divide-slate-700">
                                <div className="space-y-2 py-6">
                                    {navLinks.map((link) => (
                                        <a
                                            key={link.id}
                                            href={link.href}
                                            className={`-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold transition-colors ${isActive(link.href)
                                                ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
                                                : 'text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-slate-800'
                                                }`}
                                        >
                                            {link.label}
                                        </a>
                                    ))}
                                </div>
                                <div className="py-6 space-y-2">
                                    <a href="/cart" className="-mx-3 block rounded-lg px-3 py-2.5 text-base/7 font-semibold text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-slate-800 flex items-center gap-2">
                                        <i className="fas fa-shopping-cart" aria-hidden="true"></i>
                                        Keranjang
                                    </a>
                                    <a href="/login_register" className="-mx-3 block rounded-lg px-3 py-2.5 text-base/7 font-semibold text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-slate-800">Log in</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </dialog>
        </header>
    );
}

