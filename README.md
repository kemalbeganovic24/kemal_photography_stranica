# Kemal Photography

Moja web stranica s fotografskim portfoliom **Kemal Photography**, freelance fotograf iz Viteza (Bosna i Hercegovina). Na njoj su sportske, event, portretne i putopisne fotografije i fotografije vjenčanja.

🔗 **Stranica uživo:** [kemal-photography.onrender.com](https://kemal-photography.onrender.com)

---

## O projektu

Od 2021. fotografišem sportske utakmice, događaje i portrete u Vitezu i okolini, a ova stranica je mjesto gdje se taj rad nalazi. Sam sam je dizajnirao i napravio kao React aplikaciju. Fotografije se učitavaju iz cloud storagea, pa repozitorij ostaje mali, a galeriju je lako ažurirati.

### Funkcionalnosti

- Galerije fotografija po kategorijama: sport, događaji, portreti, putovanja
- Dva jezika, **bosanski i engleski**, uz promjenu jezika u samoj stranici
- Prilagođen prikaz za mobitel, tablet i desktop
- Slike se učitavaju iz **Supabase Storagea** umjesto da su dio same aplikacije
- Kontakt podaci za fotografisanje

---

## Tehnologije

| Oblast | Korišteno |
|---|---|
| Frontend | React (Create React App) |
| Stilizovanje | Tailwind CSS |
| Prevod | i18n (bosanski / engleski) |
| Pohrana slika | Supabase Storage |
| Hosting | Render (static site) |

**Oprema:** Canon EOS 6D Mark II, Canon EF 70–200mm f/2.8. Obrada u Adobe Lightroomu.

---

## Pokretanje lokalno

Potrebno je imati **Node.js 18+** i npm.

```bash
git clone https://github.com/kemalbeganovic24/<ime-repoa>.git
cd <ime-repoa>
npm install
npm start
```

Aplikacija se otvara na `http://localhost:3000`.

### Varijable okruženja

U korijenu projekta napravi fajl `.env` s podacima tvog Supabase projekta:

```
REACT_APP_SUPABASE_URL=url-tvog-projekta
REACT_APP_SUPABASE_ANON_KEY=tvoj-anon-kljuc
```

> Fajl `.env` nikad ne stavljaj na GitHub. Naveden je u `.gitignore`.

### Build

```bash
npm run build
```

Produkcijska verzija se pravi u folderu `build/`.

---

## Objavljivanje

Stranica je objavljena kao **Render Static Site**:

| Postavka | Vrijednost |
|---|---|
| Branch | `main` |
| Build Command | `npm install && npm run build` |
| Publish Directory | `build` |

Iste varijable okruženja dodaj i na Renderu, pod **Environment**. Svaki push na `main` automatski objavljuje novu verziju.

---

## Autorska prava

Sve fotografije © Kemal Beganović. Nije ih dozvoljeno koristiti, kopirati ni objavljivati bez dozvole. Izvorni kod je javan u svrhu portfolija.

## Kontakt

- 📧 [kemalbeganovic77@gmail.com](mailto:kemalbeganovic77@gmail.com)
- 💻 Developer portfolio: [kemal-beganovic.onrender.com](https://kemal-beganovic.onrender.com)
- 🐙 [github.com/kemalbeganovic24](https://github.com/kemalbeganovic24)
