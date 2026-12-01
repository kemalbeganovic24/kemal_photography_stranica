import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Mail, Phone, MapPin, MessageCircle, Send, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import ReactGA from 'react-ga4';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PageMeta from '../components/PageMeta';
import { CONTACT, telLink, mailLink, whatsappLink, viberLink } from '../data/contact';

// Web3Forms javni ključ – poruke iz forme stižu na mail vezan za ovaj ključ
const WEB3FORMS_KEY = 'f2e2c4ca-8f71-4d08-a36b-822ac548a73d';

const SERVICES = ['weddings', 'proms', 'portraits', 'events', 'sports', 'other'];

const inputClass =
    'w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-800 focus:border-fuchsia-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/30';

const Contact = () => {
    const { t } = useTranslation();
    const [searchParams] = useSearchParams();
    const preselected = SERVICES.includes(searchParams.get('usluga')) ? searchParams.get('usluga') : '';

    const [sending, setSending] = useState(false);

    const contactSchema = z.object({
        name: z.string().trim().min(2, t('contact_errors.name')),
        email: z.string().trim().email(t('contact_errors.email')),
        phone: z.string().trim().optional(),
        service: z.string().min(1, t('contact_errors.service')),
        date: z.string().optional(),
        message: z.string().trim().min(10, t('contact_errors.message')),
        botcheck: z.any().optional(),
    });

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(contactSchema),
        defaultValues: { service: preselected },
    });

    // Slanje preko Web3Forms – poruka stiže direktno na e-mail
    const onSubmit = async (data) => {
        const serviceLabel = t(`form_service.${data.service}`);
        setSending(true);
        try {
            const res = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({
                    access_key: WEB3FORMS_KEY,
                    subject: `Novi upit: ${serviceLabel} – ${data.name}`,
                    from_name: 'Kemal Photography – web stranica',
                    replyto: data.email,
                    'Ime i prezime': data.name,
                    'E-mail': data.email,
                    'Telefon': data.phone || '-',
                    'Usluga': serviceLabel,
                    'Datum događaja': data.date || '-',
                    'Poruka': data.message,
                    botcheck: data.botcheck ? 'on' : '',
                }),
            });
            const json = await res.json();
            if (!json.success) throw new Error(json.message);

            toast.success(t('message_sent'));
            ReactGA.event({ action: 'contact_submit', params: { service: data.service } });
            reset({ name: '', email: '', phone: '', date: '', message: '', service: '' });
        } catch (err) {
            console.error('Web3Forms:', err);
            toast.error(t('message_failed'));
        } finally {
            setSending(false);
        }
    };

    const contactRows = [
        { Icon: Mail, label: t('email'), value: CONTACT.email, href: mailLink() },
        { Icon: Phone, label: t('phone'), value: CONTACT.phoneDisplay, href: telLink },
        { Icon: MapPin, label: t('location'), value: CONTACT.location },
    ];

    return (
        <div className="min-h-screen bg-white">
            <PageMeta title={t('meta_contact')} />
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
                            {t('contact_hero_title')}
                        </h1>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            {t('contact_hero_subtitle')}
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                        {/* Forma */}
                        <motion.form
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            onSubmit={handleSubmit(onSubmit)}
                            noValidate
                            className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 space-y-5"
                        >
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">{t('form_name')} *</label>
                                <input id="name" autoComplete="name" className={inputClass} {...register('name')} />
                                {errors.name && <p className="text-sm text-red-600 mt-1">{errors.name.message}</p>}
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">{t('form_email')} *</label>
                                <input id="email" type="email" autoComplete="email" className={inputClass} {...register('email')} />
                                {errors.email && <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>}
                            </div>

                            {/* Zamka za botove – ljudi ovo polje ne vide */}
                            <input type="checkbox" tabIndex={-1} autoComplete="off" className="hidden" {...register('botcheck')} />

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">{t('form_phone')}</label>
                                    <input id="phone" type="tel" autoComplete="tel" className={inputClass} {...register('phone')} />
                                </div>
                                <div>
                                    <label htmlFor="date" className="block text-sm font-medium text-slate-700 mb-1">{t('form_date')}</label>
                                    <input id="date" type="date" className={inputClass} {...register('date')} />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="service" className="block text-sm font-medium text-slate-700 mb-1">{t('form_service_label')} *</label>
                                <select id="service" className={inputClass} {...register('service')}>
                                    <option value="">{t('form_select_service')}</option>
                                    {SERVICES.map((s) => (
                                        <option key={s} value={s}>{t(`form_service.${s}`)}</option>
                                    ))}
                                </select>
                                {errors.service && <p className="text-sm text-red-600 mt-1">{errors.service.message}</p>}
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">{t('form_message')} *</label>
                                <textarea id="message" rows={5} className={inputClass} {...register('message')} />
                                {errors.message && <p className="text-sm text-red-600 mt-1">{errors.message.message}</p>}
                            </div>

                            <button
                                type="submit"
                                disabled={sending}
                                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-fuchsia-600 to-orange-500 text-white font-semibold hover:from-fuchsia-700 hover:to-orange-600 transition disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {sending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
                                {sending ? t('form_sending') : t('form_submit')}
                            </button>
                            <p className="text-xs text-slate-500">{t('form_hint')}</p>
                        </motion.form>

                        {/* Contact Information */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="lg:pl-8"
                        >
                            <h2 className="text-3xl font-bold text-slate-800 mb-8">{t('contact_info_title')}</h2>

                            <div className="space-y-6">
                                {contactRows.map(({ Icon, label, value, href }) => (
                                    <div key={label} className="flex items-start space-x-4">
                                        <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-fuchsia-600 to-orange-500 text-white rounded-lg flex items-center justify-center">
                                            <Icon className="h-6 w-6" />
                                        </div>
                                        <div className="min-w-0">
                                            <h3 className="text-lg font-semibold text-slate-800">{label}</h3>
                                            {href ? (
                                                <a href={href} className="text-gray-600 hover:text-fuchsia-600 break-all">{value}</a>
                                            ) : (
                                                <p className="text-gray-600">{value}</p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8">
                                <h3 className="text-lg font-semibold text-slate-800 mb-3">{t('contact_quick')}</h3>
                                <div className="flex flex-wrap gap-3">
                                    <a
                                        href={whatsappLink()}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#25D366] text-white font-semibold hover:brightness-95 transition"
                                    >
                                        <MessageCircle className="h-5 w-5" /> WhatsApp
                                    </a>
                                    <a
                                        href={viberLink}
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#7360F2] text-white font-semibold hover:brightness-95 transition"
                                    >
                                        <MessageCircle className="h-5 w-5" /> Viber
                                    </a>
                                    <a
                                        href={telLink}
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border-2 border-slate-800 text-slate-800 font-semibold hover:bg-slate-800 hover:text-white transition"
                                    >
                                        <Phone className="h-5 w-5" /> {t('phone')}
                                    </a>
                                </div>
                            </div>

                            <div className="mt-8 p-6 bg-gradient-to-r from-violet-400/10 to-fuchsia-600/10 rounded-lg">
                                <h3 className="text-lg font-semibold text-slate-800 mb-2">{t('contact_urgent_title')}</h3>
                                <p className="text-gray-600">{t('contact_urgent_desc')}</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Contact;
