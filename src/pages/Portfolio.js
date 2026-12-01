import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import Footer from '../components/Footer';
import EventCard from '../components/EventCard';
import PageMeta from '../components/PageMeta';
import { sortedEvents, toViewModel } from '../data/events';

const CATEGORIES = ['weddings', 'proms', 'portraits', 'events', 'sports', 'travel'];

const Portfolio = () => {
    const { t, i18n } = useTranslation();

    // Filter se čuva u URL-u (/portfolio?kategorija=proms) pa se link može podijeliti
    const [searchParams, setSearchParams] = useSearchParams();
    const active = searchParams.get('kategorija') || 'all';

    const visibleEvents = useMemo(
        () =>
            sortedEvents
                .filter((e) => active === 'all' || e.category === active)
                .map((e) => toViewModel(e, i18n.language)),
        [active, i18n.language]
    );

    const counts = useMemo(() => {
        const c = {};
        sortedEvents.forEach((e) => { c[e.category] = (c[e.category] || 0) + 1; });
        return c;
    }, []);

    const selectCategory = (key) => {
        if (key === 'all') setSearchParams({});
        else setSearchParams({ kategorija: key });
    };

    const chip = (key, label, count) => (
        <button
            key={key}
            type="button"
            onClick={() => selectCategory(key)}
            aria-pressed={active === key}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                active === key
                    ? 'bg-gradient-to-r from-fuchsia-600 to-orange-500 text-white shadow'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-fuchsia-400 hover:text-fuchsia-600'
            }`}
        >
            {label} <span className="opacity-70">({count})</span>
        </button>
    );

    return (
        <div className="min-h-screen bg-white">
            <PageMeta title={t('meta_portfolio')} />
            <Header />

            {/* Hero Section */}
            <section className="py-20 bg-gradient-to-r from-violet-400/10 to-fuchsia-600/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
                            {t('portfolio_title')}
                        </h1>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            {t('portfolio_subtitle')}
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Portfolio Grid */}
            <section className="py-12 md:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-wrap justify-center gap-2 mb-10">
                        {chip('all', t('filter_all'), sortedEvents.length)}
                        {CATEGORIES.filter((c) => counts[c]).map((c) => chip(c, t(`filter.${c}`), counts[c]))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {visibleEvents.map((event, index) => (
                            <motion.div
                                key={event.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: (index % 3) * 0.1 }}
                            >
                                <EventCard {...event} />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Portfolio;
