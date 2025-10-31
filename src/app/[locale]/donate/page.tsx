import {useTranslations} from 'next-intl';
import Link from 'next/link';
import {Heart, CreditCard, QrCode, DollarSign} from 'lucide-react';
import {use} from 'react';

export default function DonatePage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = use(params);
  const isUrdu = locale === 'ur';
  
  return (
    <div className="min-h-screen py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full flex items-center justify-center">
            <Heart className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            {isUrdu ? 'عطیہ کریں' : 'Make a Donation'}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            {isUrdu ? 'آپ کا عطیہ زندگیوں کو تبدیل کرتا ہے' : 'Your contribution transforms lives'}
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl mb-8">
          <h2 className="text-2xl font-bold mb-6">{isUrdu ? 'عطیہ کے اختیارات' : 'Donation Options'}</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="border-2 border-emerald-600 rounded-xl p-6 text-center hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-all cursor-pointer">
              <DollarSign className="w-12 h-12 mx-auto mb-4 text-emerald-600" />
              <h3 className="text-xl font-bold mb-2">{isUrdu ? 'پاکستانی روپیہ' : 'PKR Payment'}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">JazzCash, EasyPaisa, Bank Transfer</p>
            </div>
            
            <div className="border-2 border-blue-600 rounded-xl p-6 text-center hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all cursor-pointer">
              <CreditCard className="w-12 h-12 mx-auto mb-4 text-blue-600" />
              <h3 className="text-xl font-bold mb-2">{isUrdu ? 'امریکی ڈالر' : 'USD Payment'}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">PayPal, Credit/Debit Card</p>
            </div>
          </div>

          <div className="text-center py-12 border-t border-gray-200 dark:border-gray-700">
            <QrCode className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-xl font-bold mb-2">{isUrdu ? 'جلد آ رہا ہے' : 'Coming Soon'}</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {isUrdu ? 'ہم محفوظ ادائیگی کے انضمام پر کام کر رہے ہیں' : 'We are working on secure payment integration'}
            </p>
            <Link href={`/${locale}`} className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold transition-all">
              <span>{isUrdu ? 'ہوم پر واپس' : 'Back to Home'}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
