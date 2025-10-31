import Link from 'next/link';
import {Mail, Phone, MapPin, Send} from 'lucide-react';
import {use} from 'react';

export default function ContactPage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = use(params);
  const isUrdu = locale === 'ur';
  
  return (
    <div className="min-h-screen py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            {isUrdu ? 'ہم سے رابطہ کریں' : 'Contact Us'}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            {isUrdu ? 'ہم آپ کی بات سننے کے لیے یہاں ہیں' : 'We are here to listen to you'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center shadow-lg">
            <div className="w-12 h-12 mx-auto mb-4 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center">
              <Mail className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="font-bold mb-2">{isUrdu ? 'ای میل' : 'Email'}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">arooj@ngo.com</p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center shadow-lg">
            <div className="w-12 h-12 mx-auto mb-4 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center">
              <Phone className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="font-bold mb-2">{isUrdu ? 'فون' : 'Phone'}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">+92 123 456 789</p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center shadow-lg">
            <div className="w-12 h-12 mx-auto mb-4 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center">
              <MapPin className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="font-bold mb-2">{isUrdu ? 'مقام' : 'Location'}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">{isUrdu ? 'گوجرانوالہ، پاکستان' : 'Gujranwala, Pakistan'}</p>
          </div>
        </div>

        <div className="text-center py-12">
          <Send className="w-16 h-16 mx-auto mb-4 text-gray-400" />
          <h2 className="text-xl font-bold mb-2">{isUrdu ? 'رابطہ فارم جلد آ رہا ہے' : 'Contact Form Coming Soon'}</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            {isUrdu ? 'ہم فعال رابطہ فارم پر کام کر رہے ہیں' : 'We are working on an interactive contact form'}
          </p>
          <Link href={`/${locale}`} className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold transition-all">
            <span>{isUrdu ? 'ہوم پر واپس' : 'Back to Home'}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
