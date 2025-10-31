import Link from 'next/link';
import {HelpCircle} from 'lucide-react';
import {use} from 'react';

export default function FAQPage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = use(params);
  const isUrdu = locale === 'ur';
  
  return (
    <div className="min-h-screen py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">{isUrdu ? 'عمومی سوالات' : 'Frequently Asked Questions'}</h1>
        <div className="text-center py-20">
          <HelpCircle className="w-20 h-20 mx-auto mb-6 text-emerald-600" />
          <h2 className="text-2xl font-bold mb-4">{isUrdu ? 'جلد آ رہا ہے' : 'Coming Soon'}</h2>
          <Link href={`/${locale}`} className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold transition-all">
            <span>{isUrdu ? 'ہوم پر واپس' : 'Back to Home'}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
