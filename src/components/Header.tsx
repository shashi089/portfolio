"use client";

import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { Menu, X, Code2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', to: 'home' },
        { name: 'About', to: 'about' },
        { name: 'Experience', to: 'experience' },
        { name: 'Projects', to: 'projects' },
        { name: 'Open Source', to: 'opensource' },
        { name: 'Education', to: 'education' },
        { name: 'Contact', to: 'contact' },
    ];

    return (
        <header
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'py-4 shadow-lg' : 'py-6'} ${isOpen ? 'bg-slate-950' : scrolled ? 'glass' : 'bg-transparent'}`}
        >
            <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
                <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} role="link" aria-label="Go to top of page">
                    <Code2 className="text-violet-500 w-8 h-8" />
                    <span className="text-xl font-bold tracking-tight">Shashidhar<span className="text-violet-500">.</span></span>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex gap-8" aria-label="Main navigation">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.to}
                            href={`#${link.to}`}
                            smooth={true}
                            duration={500}
                            spy={true}
                            offset={-64}
                            className="text-slate-300 hover:text-violet-400 cursor-pointer text-sm font-medium transition-colors"
                            activeClass="text-violet-400 font-semibold"
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-slate-300 hover:text-white"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={isOpen}
                    aria-controls="mobile-nav"
                >
                    {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
                </button>

                {/* Mobile Nav */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            id="mobile-nav"
                            role="navigation"
                            aria-label="Mobile navigation"
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="absolute top-full left-0 w-full bg-slate-950 border-y border-slate-800 p-4 md:hidden flex flex-col gap-4 shadow-xl"
                        >
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.to}
                                    href={`#${link.to}`}
                                    smooth={true}
                                    duration={500}
                                    offset={-64}
                                    className="text-slate-300 hover:text-violet-400 cursor-pointer block py-2 text-center"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </header>
    );
};

export default Header;
