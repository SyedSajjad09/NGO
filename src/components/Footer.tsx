'use client';

import Link from 'next/link';
import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { useLocale } from 'next-intl';
import { memo } from 'react';

const Footer = memo(function Footer() {
  const locale = useLocale();
  const currentYear = new Date().getFullYear();
  
  const isUrdu = locale === 'ur';
  
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-gray-300 pt-12 sm:pt-14 md:pt-16 lg:pt-20 pb-6 sm:pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12 mb-10 sm:mb-12 lg:mb-14">
          {/* About Section */}
          <div className="space-y-4 text-center sm:text-left">
            <div className="flex items-center gap-2.5 justify-center sm:justify-start">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 via-emerald-500 to-green-600 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg shadow-emerald-500/30">
                <Heart className="w-5 h-5 text-white fill-white" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                {isUrdu ? 'امید فاؤنڈیشن' : 'Hope Foundation'}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400 max-w-xs mx-auto sm:mx-0">
              {isUrdu
                ? 'پاکستان میں یتیم لڑکیوں اور بیواؤں کو تعلیم اور ہنر کے ذریعے بااختیار بنانا۔'
                : 'Empowering orphan girls and widows in Pakistan through education and skills development.'}
            </p>
            <div className="flex gap-3 justify-center sm:justify-start pt-2">
              <a 
                href="https://facebook.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-800/80 hover:bg-gradient-to-br hover:from-emerald-500 hover:to-green-600 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-emerald-500/30 group" 
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-800/80 hover:bg-gradient-to-br hover:from-emerald-500 hover:to-green-600 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-emerald-500/30 group" 
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-800/80 hover:bg-gradient-to-br hover:from-emerald-500 hover:to-green-600 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-emerald-500/30 group" 
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-800/80 hover:bg-gradient-to-br hover:from-emerald-500 hover:to-green-600 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-emerald-500/30 group" 
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div className="text-center sm:text-left">
            <h3 className="text-white font-semibold mb-4 text-lg tracking-tight">
              {isUrdu ? 'فوری لنکس' : 'Quick Links'}
            </h3>
            <ul className="space-y-2.5">
              <li><Link href={`/${locale}`} className="text-sm text-gray-400 hover:text-emerald-400 transition-all inline-block hover:translate-x-1 duration-200">{isUrdu ? 'ہوم' : 'Home'}</Link></li>
              <li><Link href={`/${locale}/about`} className="text-sm text-gray-400 hover:text-emerald-400 transition-all inline-block hover:translate-x-1 duration-200">{isUrdu ? 'ہمارے بارے' : 'About Us'}</Link></li>
              <li><Link href={`/${locale}/campaigns`} className="text-sm text-gray-400 hover:text-emerald-400 transition-all inline-block hover:translate-x-1 duration-200">{isUrdu ? 'مہمات' : 'Campaigns'}</Link></li>
              <li><Link href={`/${locale}/impact`} className="text-sm text-gray-400 hover:text-emerald-400 transition-all inline-block hover:translate-x-1 duration-200">{isUrdu ? 'اثرات' : 'Our Impact'}</Link></li>
              <li><Link href={`/${locale}/contact`} className="text-sm text-gray-400 hover:text-emerald-400 transition-all inline-block hover:translate-x-1 duration-200">{isUrdu ? 'رابطہ' : 'Contact'}</Link></li>
            </ul>
          </div>
          
          {/* Support */}
          <div className="text-center sm:text-left">
            <h3 className="text-white font-semibold mb-4 text-lg tracking-tight">
              {isUrdu ? 'مدد' : 'Support'}
            </h3>
            <ul className="space-y-2.5">
              <li><Link href={`/${locale}/donate`} className="text-sm text-gray-400 hover:text-emerald-400 transition-all inline-block hover:translate-x-1 duration-200">{isUrdu ? 'عطیہ کریں' : 'Donate'}</Link></li>
              <li><Link href={`/${locale}/volunteer`} className="text-sm text-gray-400 hover:text-emerald-400 transition-all inline-block hover:translate-x-1 duration-200">{isUrdu ? 'رضاکار' : 'Volunteer'}</Link></li>
              <li><Link href={`/${locale}/partner`} className="text-sm text-gray-400 hover:text-emerald-400 transition-all inline-block hover:translate-x-1 duration-200">{isUrdu ? 'شراکت دار' : 'Partner'}</Link></li>
              <li><Link href={`/${locale}/faq`} className="text-sm text-gray-400 hover:text-emerald-400 transition-all inline-block hover:translate-x-1 duration-200">{isUrdu ? 'عمومی سوالات' : 'FAQ'}</Link></li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div className="text-center sm:text-left">
            <h3 className="text-white font-semibold mb-4 text-lg tracking-tight">
              {isUrdu ? 'رابطہ کریں' : 'Contact Us'}
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 justify-center sm:justify-start">
                <MapPin className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-400 text-left">
                  {isUrdu
                    ? 'گوجرانوالہ، پاکستان'
                    : 'Gujranwala, Pakistan'}
                </span>
              </li>
              <li className="flex items-center gap-3 justify-center sm:justify-start">
                <Phone className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <a href="tel:+92123456789" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">
                  +92 123 456 789
                </a>
              </li>
              <li className="flex items-center gap-3 justify-center sm:justify-start">
                <Mail className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <a href="mailto:arooj@ngo.com" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors break-all">
                  arooj@ngo.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800/50">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400 text-center sm:text-left order-2 sm:order-1">
              © {currentYear} {isUrdu ? 'امید فاؤنڈیشن' : 'Hope Foundation'}. {isUrdu ? 'تمام حقوق محفوظ ہیں۔' : 'All rights reserved.'}
            </p>
            <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 text-sm order-1 sm:order-2">
              <Link href={`/${locale}/privacy`} className="text-gray-400 hover:text-emerald-400 transition-colors whitespace-nowrap">
                {isUrdu ? 'پرائیویسی پالیسی' : 'Privacy Policy'}
              </Link>
              <span className="hidden sm:inline text-gray-700">•</span>
              <Link href={`/${locale}/terms`} className="text-gray-400 hover:text-emerald-400 transition-colors whitespace-nowrap">
                {isUrdu ? 'شرائط و ضوابط' : 'Terms of Service'}
              </Link>
              <span className="hidden sm:inline text-gray-700">•</span>
              <Link href={`/${locale}/transparency`} className="text-gray-400 hover:text-emerald-400 transition-colors whitespace-nowrap">
                {isUrdu ? 'شفافیت' : 'Transparency'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
});

export default Footer;
