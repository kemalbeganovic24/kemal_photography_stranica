import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const savedLanguage = (() => {
    try { return localStorage.getItem('lang') || 'bs'; } catch { return 'bs'; }
})();

const resources = {
    bs: {
        translation: {

            // Zajedničko
            "brand": "Kemal Photography",
            "photos_count": "{{count}} fotografija",
            "language": "Jezik",
            "open_menu": "Otvori meni",
            "close_menu": "Zatvori meni",
            "meta_home": "Kemal Photography – fotograf iz Viteza",
            "meta_portfolio": "Portfolio",
            "meta_about": "O meni",
            "meta_services": "Usluge i cijene",
            "meta_contact": "Kontakt",
            "meta_description": "Fotograf iz Viteza: vjenčanja, mature, portreti, sport i događaji u Srednjoj Bosni.",

            // Portfolio filteri
            "filter_all": "Sve",
            "filter": {
                "weddings": "Vjenčanja",
                "proms": "Mature",
                "portraits": "Portreti",
                "events": "Događaji",
                "sports": "Sport",
                "travel": "Putovanja"
            },

            // Galerija
            "event_about": "O ovom događaju",
            "event_details": "Detalji o događaju",
            "event_gallery": "Galerija slika",
            "event_not_found_desc": "Galerija je trenutno u obradi ili je uklonjena.",
            "lightbox_close": "Zatvori",
            "lightbox_prev": "Prethodna fotografija",
            "lightbox_next": "Sljedeća fotografija",

            // Kontakt forma
            "form_phone": "Broj telefona",
            "form_date": "Datum događaja (ako je poznat)",
            "form_send_whatsapp": "Pošalji na WhatsApp",
            "form_send_email": "Pošalji e-mailom",
            "form_hint": "Odgovaram na e-mail koji ste upisali, obično u roku od 24 sata.",
            "form_sending": "Šaljem...",
            "form_service": {
                "weddings": "Vjenčanje",
                "proms": "Matura",
                "portraits": "Portretna sesija",
                "events": "Događaj",
                "sports": "Sport",
                "other": "Ostalo"
            },
            "msg_greeting": "Pozdrav Kemale, šaljem upit preko web stranice.",
            "contact_quick": "Najbrže preko poruke",
            "service_inquiry": "Pošalji upit",
            // Navigacija
            "hero_capturing": "Bilježimo",
            "hero_moments": "prelijepe trenutke",
            "hero_btn_portfolio": "Pogledaj Portfolio / Galeriju",
            "hero_btn_contact": "Kontaktiraj me!",

            "events_heading": "Posljednja izdanja",
            "events_subheading": "Pogledajte najnovije fotografske projekte!",
            "events_view_all": "Pogledaj sve",

            "portfolio_title": "Portfolio / Galerija slika",
            "portfolio_subtitle": "Pogledajte sva izdanja koja sam izdvojio za Vas!",

            "event_not_found": "Događaj nije pronađen",
            "back_to_portfolio": "Nazad na portfolio",

            "nav_home": "Početna",
            "nav_portfolio": "Portfolio",
            "nav_services": "Usluge",
            "nav_about": "O meni",
            "nav_contact": "Kontakt",

            "footer_desc": "Profesionalno bilježenje vaših najvažnijih životnih trenutaka kroz objektiv kreativnosti i strasti.",
            "footer_links_title": "Brzi linkovi",
            "footer_contact_title": "Kontakt informacije",
            "footer_rights": "Sva prava zadržana.",

            "services_title": "Naše Usluge",
            "services_subtitle": "Nudimo širok spektar profesionalnih fotografskih usluga prilagođenih vašim željama.",
            "service_weddings_title": "Vjenčanja & Zaruke",
            "service_weddings_desc": "Bilježenje emocija, osmijeha i neprocjenjivih trenutaka vašeg posebnog dana kroz spontane i umjetničke fotografije.",
            "service_portraits_title": "Portreti & Sesije",
            "service_portraits_desc": "Individualne, porodične ili poslovne portretne sesije na lokaciji po vašem izboru ili u studiju.",
            "service_events_title": "Događaji & Manifestacije",
            "service_events_desc": "Profesionalno pokrivanje kulturnih, sportskih, školskih (mature) i korporativnih događaja.",

            "about_badge": "Upoznajte fotografa",
            "about_title": "Kreativnost iza objektiva",
            "about_text_1": "Zovem se Kemal i fotografija je moja strast već godinama. Specijalizovan sam za bilježenje prirodnih, spontanih trenutaka koji prenose iskrene emocije.",
            "about_text_2": "Bilo da se radi o vašem vjenčanju, maturi, portretu ili važnom događaju, moj cilj je kreirati vizuelne priče koje ćete rado gledati i nakon mnogo godina.",

            "contact_title": "Kontaktirajte Nas",
            "contact_subtitle": "Imate pitanja ili želite rezervisati termin? Javite nam se!",
            "contact_info_title": "Informacije za kontakt",
            "phone": "Telefon",
            "email": "E-mail",
            "location": "Lokacija",
            "form_name": "Ime i prezime",
            "form_email": "E-mail adresa",
            "form_message": "Poruka",
            "form_submit": "Pošalji poruku",
            "message_sent": "Poruka je uspješno poslana! Javit ću vam se uskoro.",

            "about_page_title": "O meni",
            "about_page_hero_text": "Zovem se Kemal i bavim se fotografijom sa ciljem da uhvatim trenutke koje se pamte. Bavim se portretima, događajima, sportom i kreativnom fotografijom, ali jednako volim i mir prirode gdje mogu fotografisati pejzaže. Editovanje u Lightroomu mi je posebno zadovoljstvo jer to mi je vrijeme za smirenje, uživanje i kreativnost, gdje svakoj fotografiji dam njen jedinstveni izgled i atmosferu.",
            "about_story_title": "Moja priča",
            "about_story_text": "Kemal Photography je nastao u oktobru 2022. godine, najprije kao jednostavna zabava i način da zabilježim trenutke koji mi se sviđaju. Malo po malo, kroz fotografiju, razvijao sam svoj stil i gledanje svijeta, istražujući prirodu, gradove, putovanja i ljude. Danas, ono što je počelo kao igra, postalo je moja strast i način da dijelim svoj pogled na svijet kroz objektiv.",
            "about_stat_clients": "Zadovoljnih korisnika",
            "about_stat_photos": "Fotografija",
            "about_skills_title": "Moje vještine",
            "skills": {
                "creativity": "Kreativnost",
                "persistence": "Upornost",
                "technical_skills": "Tehnička vještina",
                "patience": "Strpljenje"
            },
            "services_hero_title": "Usluge",
            "equipment_title": "Fotografska oprema",
            "equipment_subtitle": "Radim s Canon opremom i profesionalnim objektivima kako bi svaka fotografija bila oštra, jasna i spremna za print.",
            "equipment_cat": {
                "cameras": "Kamere",
                "lenses": "Canon EF i EF-S objektivi",
                "accessories": "Osvjetljenje i oprema"
            },
            "services_list": {
                "weddings": {
                    "title": "Vjenčanja",
                    "description": "",
                    "f1": "Cjelodnevno slikanje",
                    "f2": "Općinsko/Šerijatsko vjenčanje",
                    "f3": "Editovanje (Lightroom)",
                    "price": "Od 400 KM"
                },
                "portraits": {
                    "title": "Portretske sesije",
                    "description": "Portretske sesije za individualne osobe, grupe, porodice, parove i slično.",
                    "f1": "Sesija od 1 do 4 sata",
                    "price": "Na upit"
                },
                "proms": {
                    "title": "Mature",
                    "description": "Individualne i grupne fotografije za maturske večeri i maturska slikanja.",
                    "f1": "Slikanje na lokaciji po dogovoru",
                    "price": "Na upit"
                },
                "events": {
                    "title": "Događaji / eventi",
                    "description": "Profesionalno pokrivanje kulturnih, društvenih i privatnih događaja.",
                    "f1": "",
                    "price": "Na upit"
                },
                "sports": {
                    "title": "Sport",
                    "description": "",
                    "f1": "Nogomet, futsal, košarka, stolni tenis, tenis",
                    "price": "Na upit"
                }
            },
            "contact_hero_title": "Kontaktiraj me!",
            "contact_hero_subtitle": "Spremni ste? Javite se i zajedno ćemo zabilježiti vaše posebne trenutke!",
            "contact_urgent_title": "Hitno javljanje",
            "contact_urgent_desc": "Obično odgovorim u roku od 24 sata. Ako je hitno, nazovite ili pišite na WhatsApp ili Viber.",
            "form_service_label": "Odaberite uslugu",
            "form_select_service": "-- Izaberite uslugu --",
            "message_failed": "Slanje poruke nije uspjelo. Pokušajte ponovo.",
            "contact_errors": {
                "name": "Ime mora imati najmanje 2 znaka",
                "email": "Unesite važeću e-mail adresu",
                "phone": "Unesite važeći broj telefona (najmanje 10 cifara)",
                "service": "Molimo odaberite uslugu",
                "message": "Poruka mora imati najmanje 10 znakova"
            },
        },

    },
    en: {
        translation: {

            // Common
            "brand": "Kemal Photography",
            "photos_count": "{{count}} photos",
            "language": "Language",
            "open_menu": "Open menu",
            "close_menu": "Close menu",
            "meta_home": "Kemal Photography – photographer from Vitez",
            "meta_portfolio": "Portfolio",
            "meta_about": "About me",
            "meta_services": "Services & pricing",
            "meta_contact": "Contact",
            "meta_description": "Photographer from Vitez, Bosnia and Herzegovina: weddings, proms, portraits, sports and events.",

            // Portfolio filters
            "filter_all": "All",
            "filter": {
                "weddings": "Weddings",
                "proms": "Proms",
                "portraits": "Portraits",
                "events": "Events",
                "sports": "Sports",
                "travel": "Travel"
            },

            // Gallery
            "event_about": "About this event",
            "event_details": "Event details",
            "event_gallery": "Photo gallery",
            "event_not_found_desc": "This gallery is being prepared or has been removed.",
            "lightbox_close": "Close",
            "lightbox_prev": "Previous photo",
            "lightbox_next": "Next photo",

            // Contact form
            "form_phone": "Phone number",
            "form_date": "Event date (if known)",
            "form_send_whatsapp": "Send via WhatsApp",
            "form_send_email": "Send via e-mail",
            "form_hint": "I will reply to the e-mail you entered, usually within 24 hours.",
            "form_sending": "Sending...",
            "form_service": {
                "weddings": "Wedding",
                "proms": "Prom",
                "portraits": "Portrait session",
                "events": "Event",
                "sports": "Sports",
                "other": "Other"
            },
            "msg_greeting": "Hi Kemal, I'm sending an inquiry from your website.",
            "contact_quick": "Fastest via message",
            "service_inquiry": "Send an inquiry",
            // Navigation
            "hero_capturing": "Capturing",
            "hero_moments": "beautiful moments",
            "hero_btn_portfolio": "View Portfolio / Gallery",
            "hero_btn_contact": "Contact me!",

            "events_heading": "Latest Releases",
            "events_subheading": "Check out my latest photography projects!",
            "events_view_all": "View All",

            "portfolio_title": "Portfolio / Image Gallery",
            "portfolio_subtitle": "Take a look at all the sessions I have prepared for you!",

            "event_not_found": "Event not found",
            "back_to_portfolio": "Back to portfolio",

            "nav_home": "Home",
            "nav_portfolio": "Portfolio",
            "nav_services": "Services",
            "nav_about": "About Me",
            "nav_contact": "Contact",

            "footer_desc": "Professionally capturing your most important life moments through the lens of creativity and passion.",
            "footer_links_title": "Quick Links",
            "footer_contact_title": "Contact Info",
            "footer_rights": "All rights reserved.",

            "services_title": "Our Services",
            "services_subtitle": "We offer a wide range of professional photography services tailored to your needs.",
            "service_weddings_title": "Weddings & Engagements",
            "service_weddings_desc": "Capturing emotions, smiles, and priceless moments of your special day through candid and artistic photography.",
            "service_portraits_title": "Portraits & Sessions",
            "service_portraits_desc": "Individual, family, or business portrait sessions at a location of your choice or in a studio.",
            "service_events_title": "Events & Ceremonies",
            "service_events_desc": "Professional coverage of cultural, sports, school (proms), and corporate events.",

            "about_badge": "Meet the Photographer",
            "about_title": "Creativity Behind the Lens",
            "about_text_1": "My name is Kemal and photography has been my passion for years. I specialize in capturing natural, candid moments that convey genuine emotions.",
            "about_text_2": "Whether it is your wedding, prom, portrait session, or an important event, my goal is to create visual stories that you will cherish for years to come.",

            "contact_title": "Contact Us",
            "contact_subtitle": "Have questions or want to book a session? Reach out to us!",
            "contact_info_title": "Contact Information",
            "phone": "Phone",
            "email": "E-mail",
            "location": "Location",
            "form_name": "Full Name",
            "form_email": "Email Address",
            "form_message": "Message",
            "form_submit": "Send Message",
            "message_sent": "Message sent successfully!",

            "about_page_title": "About Me",
            "about_page_hero_text": "My name is Kemal and I do photography with the goal of capturing memorable moments. I specialize in portraits, events, sports, and creative photography, but I also enjoy the peace of nature where I can capture landscapes. Editing in Lightroom is a special pleasure for me as it gives me time to relax, enjoy, and unleash creativity, giving each photo its unique look and atmosphere.",
            "about_story_title": "My Story",
            "about_story_text": "Kemal Photography was founded in October 2022, initially as simple fun and a way to capture moments I loved. Step by step, through photography, I developed my style and perspective on the world, exploring nature, cities, travel, and people. Today, what started as a passion project has become my way of sharing my view of the world through the lens.",
            "about_stat_clients": "Satisfied Clients",
            "about_stat_photos": "Photos Taken",
            "about_skills_title": "My Skills",
            "skills": {
                "creativity": "Creativity",
                "persistence": "Persistence",
                "technical_skills": "Technical Skills",
                "patience": "Patience"
            },
            "services_hero_title": "Services",
            "equipment_title": "Photography Equipment",
            "equipment_subtitle": "I work with Canon gear and professional lenses so that every photo is sharp, clear and print-ready.",
            "equipment_cat": {
                "cameras": "Cameras",
                "lenses": "Canon EF & EF-S Lenses",
                "accessories": "Lighting & Gear"
            },
            "services_list": {
                "weddings": {
                    "title": "Weddings",
                    "description": "",
                    "f1": "Full-day coverage",
                    "f2": "Civil / Religious ceremonies",
                    "f3": "Professional Lightroom editing",
                    "price": "Starting at 400 KM"
                },
                "portraits": {
                    "title": "Portrait Sessions",
                    "description": "Portrait sessions for individuals, groups, families, couples, and more.",
                    "f1": "1-4 hours session",
                    "price": "On request"
                },
                "proms": {
                    "title": "Proms",
                    "description": "Individual and group photos for prom nights and graduation shoots.",
                    "f1": "Shoot at a location of your choice",
                    "price": "On request"
                },
                "events": {
                    "title": "Events",
                    "description": "Professional coverage of cultural, social, and private events.",
                    "f1": "",
                    "price": "On request"
                },
                "sports": {
                    "title": "Sports",
                    "description": "",
                    "f1": "Football, futsal, basketball, table tennis, tennis",
                    "price": "On request"
                }
            },
            "contact_hero_title": "Contact Me!",
            "contact_hero_subtitle": "Ready to capture your special moments? Let's talk about your wishes and create something special together!",
            "contact_urgent_title": "Urgent Inquiry",
            "contact_urgent_desc": "I usually reply within 24 hours. In case of an emergency, feel free to call. For quick messages, use WhatsApp or Viber!",
            "form_service_label": "Select a Service",
            "form_select_service": "-- Choose a service --",
            "message_failed": "Failed to send message. Please try again.",
            "contact_errors": {
                "name": "Name must be at least 2 characters",
                "email": "Please enter a valid email address",
                "phone": "Please enter a valid phone number (at least 10 digits)",
                "service": "Please select a service",
                "message": "Message must be at least 10 characters"
            },
        }
    }
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: savedLanguage,
        fallbackLng: "bs",
        interpolation: {
            escapeValue: false
        }
    });

// <html lang="..."> prati odabrani jezik (bitno za Google i čitače ekrana)
const syncLanguage = (lng) => {
    document.documentElement.lang = lng;
    try { localStorage.setItem('lang', lng); } catch { /* privatni način rada */ }
};
syncLanguage(i18n.language);
i18n.on('languageChanged', syncLanguage);

export default i18n;