import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, MapPin, Camera } from 'lucide-react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ImageGallery from '../components/ImageGallery';
import ReactGA from 'react-ga4';
import { useTranslation } from 'react-i18next';
import PageMeta from '../components/PageMeta';
import { getEventById, toViewModel } from '../data/events';

const EventDetail = () => {
    const { eventId } = useParams();

    const { t, i18n } = useTranslation();
    const raw = getEventById(eventId);
    const event = raw ? toViewModel(raw, i18n.language) : null;

    // Nova galerija uvijek počinje od vrha stranice
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [eventId]);

    useEffect(() => {
        if (event) {
            ReactGA.event({
                action: 'view_album',
                params: {
                    album_id: eventId,
                    album_title: event.title,
                    album_location: event.location
                }
            });
        }
    }, [eventId]); // eslint-disable-line react-hooks/exhaustive-deps

    if (!event) {
        return (
            <div className="min-h-screen bg-white">
                <PageMeta title={t('event_not_found')} />
                <Header />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                    <h1 className="text-4xl font-bold text-slate-800 mb-4">{t('event_not_found')}</h1>
                    <p className="text-gray-600 mb-8">{t('event_not_found_desc')}</p>
                    <Link
                        to="/portfolio"
                        className="inline-flex items-center px-6 py-3 bg-fuchsia-600 text-white font-semibold rounded-lg hover:bg-fuchsia-700 transition-colors"
                    >
                        <ArrowLeft className="mr-2 h-5 w-5" />
                        {t('back_to_portfolio')}
                    </Link>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white">
            <PageMeta title={event.title} description={event.description || undefined} />
            <Header />

            {/* Hero Section */}
            <section className="relative h-96 overflow-hidden">
                <img
                    src={event.coverImage}
                    alt={event.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-8 left-0 right-0">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <Link
                            to="/portfolio"
                            className="inline-flex items-center text-white hover:text-gray-300 transition-colors mb-4"
                        >
                            <ArrowLeft className="mr-2 h-5 w-5" />
                            {t('back_to_portfolio')}
                        </Link>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-5xl font-bold text-white"
                        >
                            {event.title}
                        </motion.h1>
                    </div>
                </div>
            </section>

            {/* Event Details */}
            <section className="py-12 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {event.description && (
                            <div className="lg:col-span-2">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                >
                                    <h2 className="text-2xl font-bold text-slate-800 mb-4">{t('event_about')}</h2>
                                    <p className="text-gray-600 text-lg leading-relaxed whitespace-pre-line">{event.description}</p>
                                </motion.div>
                            </div>
                        )}
                        <div>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="bg-white rounded-lg shadow-md p-6"
                            >
                                <h3 className="text-xl font-semibold text-slate-800 mb-4">{t('event_details')}</h3>
                                <div className="space-y-4">
                                    <div className="flex items-center space-x-3">
                                        <Calendar className="h-5 w-5 text-fuchsia-600" />
                                        <span className="text-gray-600">{event.date}</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <MapPin className="h-5 w-5 text-fuchsia-600" />
                                        <span className="text-gray-600">{event.location}</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <Camera className="h-5 w-5 text-fuchsia-600" />
                                        <span className="text-gray-600">{t('photos_count', { count: event.imageCount })}</span>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Image Gallery */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">{t('event_gallery')}</h2>
                        <ImageGallery images={event.images} />
                    </motion.div>

                    <div className="text-center mt-16">
                        <Link
                            to="/contact"
                            className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-fuchsia-600 to-orange-500 text-white font-semibold rounded-lg hover:from-fuchsia-700 hover:to-orange-600 transition-all duration-300"
                        >
                            {t('hero_btn_contact')}
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default EventDetail;