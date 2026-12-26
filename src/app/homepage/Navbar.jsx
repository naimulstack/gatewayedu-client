
'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { IoSunnyOutline, IoMoonOutline } from 'react-icons/io5';
import { FiMenu, FiX, FiSearch, FiLogOut } from 'react-icons/fi';
import { authClient } from '@/lib/auth-client';

const navItems = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about-us' },
    { label: 'Academics', href: '/academics' },
    { label: 'Teachers', href: '/teachers' },
    { label: 'Facilities', href: '/facilities' },
    { label: 'Notice Board', href: '/notice' },
    { label: 'Events', href: '/events' },
    { label: 'Contact', href: '/contact' },
];

const Navbar = () => {
    const [isDark, setIsDark] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const { data: session } = authClient.useSession();

    const handleLogout = async () => {
        await authClient.signOut();
        setMobileMenuOpen(false);
    };

    useEffect(() => {
        const saved = localStorage.getItem('gatewayedu-theme');
        const prefersDark = window.matchMedia(
            '(prefers-color-scheme: dark)'
        ).matches;

        const enableDark = saved ? saved === 'dark' : prefersDark;

        setIsDark(enableDark);
        document.documentElement.classList.toggle('dark', enableDark);
    }, []);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setSearchOpen((prev) => !prev);
            }

            if (e.key === 'Escape') {
                setSearchOpen(false);
                setMobileMenuOpen(false);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const toggleTheme = () => {
        const next = !isDark;

        setIsDark(next);
        localStorage.setItem('gatewayedu-theme', next ? 'dark' : 'light');
        document.documentElement.classList.toggle('dark', next);
    };

    return (
        <>
            <header className="sticky top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-xl">

                <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

                    {/* Logo */}
                    <Link href="/" className="flex shrink-0 items-center gap-2">
                        <Image
                            src="/Images/logo.png"
                            alt="GateWayEdu Logo"
                            width={50}
                            height={50}
                            priority
                            className="h-25 w-auto object-contain"
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav
                        aria-label="Primary Navigation"
                        className="hidden lg:flex items-center gap-1"
                    >
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition-all hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Desktop Actions */}
                    <div className="hidden lg:flex items-center gap-3">

                        <button
                            onClick={() => setSearchOpen(true)}
                            aria-label="Search"
                            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--primary)]"
                        >
                            <FiSearch size={18} />
                        </button>

                        <button
                            onClick={toggleTheme}
                            aria-label="Toggle theme"
                            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--primary)]"
                        >
                            {isDark ? <IoSunnyOutline size={19} /> : <IoMoonOutline size={19} />}
                        </button>

                        {session?.user ? (
                            <>
                                <span className="max-w-[140px] truncate rounded-xl bg-[var(--primary-soft)] px-3 py-2 text-sm font-semibold text-[var(--primary)]">
                                    {session.user.name}
                                </span>

                                <button
                                    onClick={handleLogout}
                                    className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--primary)]"
                                >
                                    <FiLogOut size={16} />
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="rounded-xl px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--primary)]"
                                >
                                    Login
                                </Link>

                                <Link
                                    href="/signup"
                                    className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
                                >
                                    Sign Up
                                </Link>
                            </>
                        )}

                        <Link
                            href="/admission"
                            className="rounded-xl bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--primary-hover)]"
                        >
                            Admission
                        </Link>
                    </div>

                    {/* Mobile Actions */}
                    <div className="flex lg:hidden items-center gap-2">

                        <button
                            onClick={toggleTheme}
                            aria-label="Toggle theme"
                            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--text-secondary)]"
                        >
                            {isDark ? <IoSunnyOutline /> : <IoMoonOutline />}
                        </button>

                        <button
                            onClick={() => setMobileMenuOpen((prev) => !prev)}
                            aria-label="Toggle menu"
                            aria-expanded={mobileMenuOpen}
                            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--text-primary)]"
                        >
                            {mobileMenuOpen ? <FiX size={21} /> : <FiMenu size={21} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {mobileMenuOpen && (
                    <div className="border-t border-[var(--border)] bg-[var(--surface)] px-4 py-5 lg:hidden">

                        <nav>
                            <ul className="flex flex-col gap-1">
                                {navItems.map((item) => (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            onClick={() => setMobileMenuOpen(false)}
                                            className="block rounded-xl px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[var(--border)] pt-4">

                            {session?.user ? (
                                <>
                                    <span className="col-span-2 truncate rounded-xl bg-[var(--primary-soft)] px-4 py-2.5 text-center text-sm font-semibold text-[var(--primary)]">
                                        {session.user.name}
                                    </span>

                                    <button
                                        onClick={handleLogout}
                                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-semibold"
                                    >
                                        <FiLogOut size={16} />
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link
                                        href="/login"
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="rounded-xl border border-[var(--border)] px-4 py-3 text-center text-sm font-semibold"
                                    >
                                        Login
                                    </Link>

                                    <Link
                                        href="/signup"
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="rounded-xl border border-[var(--border)] px-4 py-3 text-center text-sm font-semibold"
                                    >
                                        Sign Up
                                    </Link>
                                </>
                            )}

                            <Link
                                href="/admission"
                                onClick={() => setMobileMenuOpen(false)}
                                className={`${session?.user ? "" : "col-span-2"} rounded-xl bg-[var(--primary)] px-4 py-3 text-center text-sm font-semibold text-white`}
                            >
                                Admission
                            </Link>
                        </div>
                    </div>
                )}
            </header>

            {/* Search Modal */}
            {searchOpen && (
                <div
                    onClick={() => setSearchOpen(false)}
                    className="fixed inset-0 z-[60] flex items-start justify-center bg-black/50 px-4 pt-28 backdrop-blur-sm"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-2xl"
                    >
                        <div className="flex items-center gap-3">
                            <FiSearch className="text-[var(--text-muted)]" size={20} />

                            <input
                                autoFocus
                                type="text"
                                placeholder="Search teachers, notices, events..."
                                className="w-full bg-transparent text-sm text-[var(--text-primary)] outline-none"
                            />

                            <button
                                onClick={() => setSearchOpen(false)}
                                className="rounded-lg px-2 py-1 text-xs text-[var(--text-muted)] hover:bg-[var(--muted)]"
                            >
                                ESC
                            </button>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-2">
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setSearchOpen(false)}
                                    className="rounded-full bg-[var(--primary-soft)] px-3 py-2 text-xs font-medium text-[var(--primary)]"
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Navbar;
