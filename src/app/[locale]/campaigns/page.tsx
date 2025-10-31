import {useTranslations} from 'next-intl';
import Link from 'next/link';
import {Heart, Search, Filter, TrendingUp} from 'lucide-react';
import {use} from 'react';

export default function CampaignsPage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = use(params);
  const isUrdu = locale === 'ur';
  
  return (
    <div className="min-h-screen py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            {isUrdu ? 'تمام مہمات' : 'All Campaigns'}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            {isUrdu ? 'زندگیوں کو تبدیل کرنے میں ہماری مدد کریں' : 'Help us transform lives through our active campaigns'}
          </p>
        </div>

        <div className="text-center py-20">
          <Heart className="w-20 h-20 mx-auto mb-6 text-emerald-600" />
          <h2 className="text-2xl font-bold mb-4">{isUrdu ? 'جلد آ رہا ہے' : 'Coming Soon'}</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            {isUrdu ? 'ہم تفصیلی مہمات کے صفحات پر کام کر رہے ہیں' : 'We are working on detailed campaign pages'}
          </p>
          <Link href={`/${locale}`} className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold transition-all">
            <span>{isUrdu ? 'ہوم پر واپس' : 'Back to Home'}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
