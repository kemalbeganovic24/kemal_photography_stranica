import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, Instagram, Facebook, Mail, Phone, Linkedin, CodeXml  } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CONTACT, telLink, mailLink } from '../data/contact';

const socials = [
    { href: CONTACT.instagram, label: 'Instagram', Icon: Instagram },
    { href: CONTACT.facebook, label: 'Facebook', Icon: Facebook },
    { href: CONTACT.linkedin, label: 'LinkedIn', Icon: Linkedin },
    { href: CONTACT.portofolio, label: 'Portofolio', Icon: CodeXml },
];

const Footer = () => {
    const { t } = useTranslation();
    const currentYear = new Date().getFullYear();

    const links = [
        { to: '/', label: t('nav_home') },
        { to: '/portfolio', label: t('nav_portfolio') },
        { to: '/services', label: t('nav_services') },
        { to: '/about', label: t('nav_about') },
        { to: '/contact', label: t('nav_contact') },
    ];

    return (
        <footer className="bg-slate-900 text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    {/* Brand */}
                    <div>
                        <Link to="/" className="flex items-center gap-2 text-2xl font-bold tracking-tight mb-4">
                            <Camera className="h-8 w-8 text-fuchsia-500" />
                            <span className="bg-gradient-to-r from-fuchsia-500 to-orange-400 bg-clip-text text-transparent">
                                Kemal Photography
                            </span>
                        </Link>
                        <p className="text-gray-400 leading-relaxed">{t('footer_desc')}</p>
                    </div>

                    {/* Brzi linkovi */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-orange-400">{t('footer_links_title')}</h4>
                        <ul className="space-y-2">
                            {links.map((link) => (
                                <li key={link.to}>
                                    <Link to={link.to} className="text-gray-400 hover:text-white transition-colors">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Kontakt i mreže */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-orange-400">{t('footer_contact_title')}</h4>
                        <ul className="space-y-3 text-gray-400">
                            <li>
                                <a href={telLink} className="flex items-center gap-2 hover:text-white transition-colors">
                                    <Phone className="h-5 w-5 text-fuchsia-500" />
                                    <span>{CONTACT.phoneDisplay}</span>
                                </a>
                            </li>
                            <li>
                                <a href={mailLink()} className="flex items-center gap-2 hover:text-white transition-colors break-all">
                                    <Mail className="h-5 w-5 text-fuchsia-500 shrink-0" />
                                    <span>{CONTACT.email}</span>
                                </a>
                            </li>
                            <li className="flex items-center gap-4 pt-2">
                                {socials.map(({ href, label, Icon }) => (
                                    <a
                                        key={label}
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={label}
                                        title={label}
                                        className="text-gray-300 hover:text-fuchsia-500 transition-colors"
                                    >
                                        <Icon className="h-5 w-5" />
                                    </a>
                                ))}
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 text-center text-gray-500 text-sm">
                    <p>&copy; {currentYear} Kemal Photography. {t('footer_rights')}</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
