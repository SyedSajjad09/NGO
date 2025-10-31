'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Heart, Moon, Sun, Globe } from 'lucide-react';
import { useLocale } from 'next-intl';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const pathname = usePathname();
  const locale = useLocale();
  
  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };
  
  const switchLocale = () => {
    const newLocale = locale === 'en' ? 'ur' : 'en';
    const newPath = pathname.replace(`/${locale}`, `/${newLocale}`);
    window.location.href = newPath;
  };
  
  const navLinks = [
    { href: `/${locale}`, label: locale === 'en' ? 'Home' : 'ہوم' },
    { href: `/${locale}/campaigns`, label: locale === 'en' ? 'Campaigns' : 'مہمات' },
    { href: `/${locale}/about`, label: locale === 'en' ? 'About' : 'ہمارے بارے' },
    { href: `/${locale}/impact`, label: locale === 'en' ? 'Impact' : 'اثرات' },
    { href: `/${locale}/contact`, label: locale === 'en' ? 'Contact' : 'رابطہ' },
  ];
  
  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm shadow-md">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center gap-2 group">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
              <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 dark:from-emerald-400 dark:to-green-400 bg-clip-text text-transparent">
              {locale === 'en' ? 'Hope Foundation' : 'امید فاؤنڈیشن'}
            </span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 xl:px-4 py-2 rounded-lg text-sm xl:text-base font-medium transition-colors ${
                  pathname === link.href
                    ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          
          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Toggle theme"
            >
              {isDark ? (
                <Sun className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              ) : (
                <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              )}
            </button>
            
            {/* Language Toggle */}
            <button
              onClick={switchLocale}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-sm font-medium text-gray-700 dark:text-gray-300"
              aria-label="Switch language"
            >
              <Globe className="w-4 h-4" />
              <span>{locale === 'en' ? 'اردو' : 'EN'}</span>
            </button>
            
            {/* Donate Button */}
            <Link
              href={`/${locale}/donate`}
              className="hidden sm:flex items-center gap-1.5 px-4 lg:px-6 py-2 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white rounded-lg font-semibold text-sm lg:text-base transition-all shadow-md hover:shadow-lg"
            >
              <Heart className="w-4 h-4" />
              <span>{locale === 'en' ? 'Donate' : 'عطیہ'}</span>
            </Link>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-700 dark:text-gray-300" />
              ) : (
                <Menu className="w-6 h-6 text-gray-700 dark:text-gray-300" />
              )}
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200 dark:border-gray-700 animate-in slide-in-from-top">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                    pathname === link.href
                      ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <button
                onClick={switchLocale}
                className="flex items-center gap-2 px-4 py-3 rounded-lg text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors sm:hidden"
              >
                <Globe className="w-5 h-5" />
                <span>{locale === 'en' ? 'Switch to Urdu' : 'انگریزی میں تبدیل کریں'}</span>
              </button>
              <Link
                href={`/${locale}/donate`}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-lg font-semibold text-base shadow-md sm:hidden"
              >
                <Heart className="w-5 h-5" />
                <span>{locale === 'en' ? 'Donate Now' : 'ابھی عطیہ کریں'}</span>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
