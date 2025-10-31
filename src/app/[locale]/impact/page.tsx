import Link from 'next/link';
import {TrendingUp, Award, Heart} from 'lucide-react';
import {use} from 'react';

export default function ImpactPage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = use(params);
  const isUrdu = locale === 'ur';
  
  return (
    <div className="min-h-screen py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl font-bold mb-6">
          {isUrdu ? 'ہمارا اثر' : 'Our Impact'}
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-12">
          {isUrdu ? 'ہم نے کتنی زندگیاں تبدیل کی ہیں' : 'How we have transformed lives'}
        </p>

        <div className="text-center py-20">
          <Award className="w-20 h-20 mx-auto mb-6 text-emerald-600" />
          <h2 className="text-2xl font-bold mb-4">{isUrdu ? 'جلد آ رہا ہے' : 'Coming Soon'}</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            {isUrdu ? 'ہم تفصیلی اثرات کی رپورٹ پر کام کر رہے ہیں' : 'We are working on detailed impact reports'}
          </p>
          <Link href={`/${locale}`} className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold transition-all">
            <span>{isUrdu ? 'ہوم پر واپس' : 'Back to Home'}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
