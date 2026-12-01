import React from 'react';
import { useTranslation } from 'react-i18next';

/**
 * Naslov taba i meta opis za svaku stranicu.
 * React 19 sam prebacuje <title> i <meta> u <head>, pa nije potreban react-helmet.
 */
const PageMeta = ({ title, description }) => {
    const { t } = useTranslation();
    const brand = t('brand');
    const fullTitle = title ? `${title} | ${brand}` : t('meta_home');

    return (
        <>
            <title>{fullTitle}</title>
            <meta name="description" content={description || t('meta_description')} />
        </>
    );
};

export default PageMeta;
