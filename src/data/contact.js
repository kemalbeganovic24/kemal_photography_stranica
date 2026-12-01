// Kontakt podaci na jednom mjestu – koriste ih Kontakt stranica, footer i forma.
export const CONTACT = {
    email: 'kemalbeganovic77@gmail.com',
    phoneDisplay: '+387 62 890 153',
    phoneIntl: '38762890153', // bez + i razmaka, za WhatsApp / Viber / tel:
    location: '72250 Vitez',
    instagram: 'https://www.instagram.com/kemal_.photography/',
    facebook: 'https://www.facebook.com/share/17YYXbQzui/',
    linkedin: 'https://www.linkedin.com/in/kemal-beganovi%C4%87-53a63b357/',
};

export const telLink = `tel:+${CONTACT.phoneIntl}`;
export const mailLink = (subject = '', body = '') =>
    `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
export const whatsappLink = (text = '') =>
    `https://wa.me/${CONTACT.phoneIntl}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
export const viberLink = `viber://chat?number=%2B${CONTACT.phoneIntl}`;
