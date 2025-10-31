import {useTranslations} from 'next-intl';
import {Heart, Users, Target, TrendingUp, Award, Globe, ArrowRight} from 'lucide-react';
import Link from 'next/link';
import {use} from 'react';

export default function HomePage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = use(params);
  const t = useTranslations('home');
  
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-emerald-900 py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block mb-4 sm:mb-6 px-4 sm:px-6 py-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-full text-emerald-700 dark:text-emerald-300 font-semibold text-xs sm:text-sm">
            ✨ {t('badge')}
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-emerald-600 to-green-600 dark:from-emerald-400 dark:to-green-400 bg-clip-text text-transparent px-2">
            {t('title')}
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 dark:text-gray-300 mb-6 sm:mb-8 max-w-3xl mx-auto px-4">
            {t('subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4">
            <Link href={`/${locale}/donate`} className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold text-base sm:text-lg flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
              <Heart className="w-4 h-4 sm:w-5 sm:h-5"/> {t('donateNow')}
            </Link>
            <Link href={`/${locale}/campaigns`} className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 border-2 border-emerald-600 text-emerald-600 dark:text-emerald-400 rounded-lg font-semibold text-base sm:text-lg flex items-center justify-center gap-2 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-all">
              {t('exploreCampaigns')} <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5"/>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          <StatCard icon={<Users/>} value="50,000+" label={t('stats.lives')} gradient="from-blue-500 to-cyan-500"/>
          <StatCard icon={<Target/>} value="250+" label={t('stats.campaigns')} gradient="from-emerald-500 to-green-500"/>
          <StatCard icon={<Heart/>} value="PKR 500M+" label={t('stats.raised')} gradient="from-pink-500 to-rose-500"/>
          <StatCard icon={<TrendingUp/>} value="98%" label={t('stats.impact')} gradient="from-purple-500 to-indigo-500"/>
        </div>
      </section>

      {/* Emotional Story Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-emerald-50 dark:from-gray-800 dark:to-emerald-900/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-3 sm:mb-4 px-4">{t('stories.title')}</h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 dark:text-gray-300 text-center mb-8 sm:mb-12 max-w-2xl mx-auto px-4">{t('stories.subtitle')}</p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-shadow">
              <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">👧</div>
              <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3">{t('stories.aisha.title')}</h3>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">{t('stories.aisha.text')}</p>
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold text-sm sm:text-base">
                <Heart className="w-4 h-4 flex-shrink-0"/> <span>{t('stories.aisha.impact')}</span>
              </div>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-shadow">
              <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">👩</div>
              <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3">{t('stories.fatima.title')}</h3>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">{t('stories.fatima.text')}</p>
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold text-sm sm:text-base">
                <Award className="w-4 h-4 flex-shrink-0"/> <span>{t('stories.fatima.impact')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Campaigns */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-3 sm:mb-4 px-4">{t('campaigns.title')}</h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 dark:text-gray-300 text-center mb-8 sm:mb-12 px-4">{t('campaigns.subtitle')}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <CampaignCard
              title={t('campaigns.education.title')}
              description={t('campaigns.education.desc')}
              raised={3250000}
              goal={5000000}
              donors={1250}
              color="emerald"
              locale={locale}
            />
            <CampaignCard
              title={t('campaigns.skills.title')}
              description={t('campaigns.skills.desc')}
              raised={1800000}
              goal={3000000}
              donors={680}
              color="blue"
              locale={locale}
            />
            <CampaignCard
              title={t('campaigns.health.title')}
              description={t('campaigns.health.desc')}
              raised={2100000}
              goal={4000000}
              donors={890}
              color="purple"
              locale={locale}
            />
          </div>
        </div>
      </section>

      {/* Why Support Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/10 dark:to-green-900/10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-8 sm:mb-12 px-4">{t('why.title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <FeatureCard icon={<Award/>} title={t('why.transparent.title')} description={t('why.transparent.desc')}/>
            <FeatureCard icon={<Globe/>} title={t('why.impactful.title')} description={t('why.impactful.desc')}/>
            <FeatureCard icon={<Heart/>} title={t('why.compassionate.title')} description={t('why.compassionate.desc')}/>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-emerald-600 to-green-600 dark:from-emerald-700 dark:to-green-700">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 px-4">{t('cta.title')}</h2>
          <p className="text-base sm:text-lg lg:text-xl mb-6 sm:mb-8 opacity-90 px-4">{t('cta.subtitle')}</p>
          <Link href={`/${locale}/donate`} className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-white text-emerald-600 rounded-lg font-bold text-base sm:text-lg hover:bg-gray-100 transition-all shadow-xl hover:-translate-y-0.5">
            <Heart className="w-4 h-4 sm:w-5 sm:h-5"/> {t('cta.button')}
          </Link>
        </div>
      </section>
    </main>
  );
}

function StatCard({icon, value, label, gradient}: {icon: React.ReactNode; value: string; label: string; gradient: string}) {
  return (
    <div className="text-center p-6 sm:p-8 rounded-xl sm:rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
      <div className={`w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 mx-auto mb-3 sm:mb-4 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-white`}>
        <div className="scale-75 sm:scale-90 lg:scale-100">{icon}</div>
      </div>
      <div className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-1 sm:mb-2">{value}</div>
      <div className="text-sm sm:text-base text-gray-600 dark:text-gray-400">{label}</div>
    </div>
  );
}

function CampaignCard({title, description, raised, goal, donors, color, locale}: any) {
  const progress = Math.round((raised / goal) * 100);
  const colors = {
    emerald: 'from-emerald-500 to-green-500',
    blue: 'from-blue-500 to-cyan-500',
    purple: 'from-purple-500 to-pink-500'
  };
  
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 flex flex-col">
      <div className={`h-40 sm:h-48 lg:h-52 bg-gradient-to-br ${colors[color as keyof typeof colors]} flex items-center justify-center`}>
        <Heart className="w-16 h-16 sm:w-20 sm:h-20 text-white/80"/>
      </div>
      <div className="p-5 sm:p-6 flex-1 flex flex-col">
        <h3 className="text-xl sm:text-2xl font-bold mb-2 line-clamp-2">{title}</h3>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-4 line-clamp-3 flex-1">{description}</p>
        <div className="mb-4">
          <div className="flex justify-between mb-2 text-xs sm:text-sm font-semibold">
            <span className="text-emerald-600 truncate">PKR {raised.toLocaleString()}</span>
            <span className="text-gray-500 ml-2">{progress}%</span>
          </div>
          <div className="h-2.5 sm:h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div className={`h-full bg-gradient-to-r ${colors[color as keyof typeof colors]} transition-all duration-500`} style={{width: `${progress}%`}}/>
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-500">
            <span className="truncate">Goal: PKR {goal.toLocaleString()}</span>
            <span className="ml-2 whitespace-nowrap">{donors} donors</span>
          </div>
        </div>
        <Link href={`/${locale}/donate`} className="block w-full py-2.5 sm:py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-center font-semibold text-sm sm:text-base transition-all hover:shadow-lg">
          Donate Now
        </Link>
      </div>
    </div>
  );
}

function FeatureCard({icon, title, description}: {icon: React.ReactNode; title: string; description: string}) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl p-6 sm:p-8 text-center shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
      <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 rounded-full bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center text-white">
        <div className="scale-75 sm:scale-100">{icon}</div>
      </div>
      <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">{title}</h3>
      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">{description}</p>
    </div>
  );
}
