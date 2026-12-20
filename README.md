# Site Informatică ULBS (versiune nouă)

Site static modern pentru Domeniul Informatică, Facultatea de Științe, ULBS.

**Stack:** Astro 7 (generare statică) · Tailwind CSS 4 · TypeScript · conținut în Markdown.
Rezultatul este HTML/CSS static (aproape fără JavaScript), deci poate fi găzduit pe orice server
(Apache/nginx existent, GitHub Pages, Netlify etc.).

## Pornire

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # generează site-ul în dist/
npm run preview   # verifică build-ul local
```

Necesită Node.js ≥ 22.

## Structura site-ului

| URL | Pagina | Înlocuiește (site vechi) |
|---|---|---|
| `/` | Acasă: hero, programe, avantaje, parteneri, noutăți, conferințe, CTA admitere | `/info/info` |
| `/despre` | Despre noi | `catedra/despre_noi.php` |
| `/echipa` | Cadre didactice (cu căutare) | `catedra/cadre_didactice/` |
| `/noutati`, `/noutati/<slug>` | Noutăți (listă + articol) | `catedra/stiri.php` |
| `/contact` | Contact + hartă | `catedra/contact.php` |
| `/admitere` | Admitere 2026 | `oferta_educationala/admitere/` |
| `/programe/licenta` | Licență Informatică | `oferta_educationala/licenta/` |
| `/programe/master` | Master STIA | `oferta_educationala/master/` |
| `/programe/cybersecurity` | Master Cybersecurity (EN) | `oferta-educationala/programe de studii/master-cyber-en` |
| `/studenti` | Licență/disertație, orare, Erasmus+ | `info_studenti/*` |
| `/cercetare` | Centrul ITI + conferințe | `cercetare/*` |

Meniul are 4 grupe: **Departament · Programe · Studenți · Cercetare**, plus buton „Admitere 2026”.

## Structura codului

```
src/
  content/news/*.md     ← o știre = un fișier Markdown
  content.config.ts     ← schema știrilor (titlu, dată, rezumat, categorie)
  data/site.ts          ← meniu, contact, parteneri, conferințe
  data/staff.ts         ← lista cadrelor didactice
  data/programs.ts      ← conținutul paginilor de program (licență, STIA, Cybersecurity)
  components/ProgramPage.astro ← șablonul comun al paginilor de program
  layouts/Base.astro    ← <head>, SEO, header, footer, temă dark/light
  components/           ← Header, Footer, PageHeader, NewsCard, LinkList
  pages/                ← o pagină = un fișier (rutare după nume)
  styles/global.css     ← culori, fonturi, componente Tailwind
```

### Cum adaugi o știre
Creează `src/content/news/numele-stirii.md`:

```md
---
title: Titlul știrii
date: 2026-12-20
summary: "O frază de rezumat."
category: Anunț   # Admitere | Conferință | Studenți | Anunț
---
Textul știrii, în Markdown.
```

## Documente (PDF / DOC)
Documentele sunt în `public/docs/<secțiune>/` și sunt listate în `src/data/docs.ts`.
Pentru un document nou: copiați fișierul în `public/docs/...` și adăugați o intrare în `docs.ts`.
`scripts/download-docs.sh` re-descarcă setul inițial de pe site-ul vechi.

Planurile licenței dinainte de 2022 trimit încă spre site-ul vechi.

## Publicare pe GitHub Pages
La fiecare push pe `main`, workflow-ul `.github/workflows/deploy.yml` construiește și publică site-ul
la `https://<user>.github.io/<repo>/`. Prima dată: **Settings → Pages → Source: GitHub Actions**.
Link-urile interne trec prin `u()` din `src/lib/url.ts`, ca să funcționeze sub subcalea `/<repo>/`.
Pentru un domeniu propriu, ștergeți `BASE_PATH` din workflow și setați `SITE_URL`.

## De completat
- Data știrii „Admitere 2026” (1 martie) este provizorie.

## Versiunea în limba engleză

- Paginile în engleză sunt în `src/pages/en/` (slug-uri în engleză: `/en/about`, `/en/team`, `/en/admission`, `/en/programmes/bachelor` etc.).
- Corespondența RO ↔ EN pentru comutatorul din antet este în `src/i18n.ts` (`routes`); tot acolo sunt textele comune ale interfeței.
- Datele în engleză: `src/data/site.ts` (`navEn`, `siteEn`, `conferencesEn`), `src/data/programs.en.ts`, etichetele `en` din `src/data/docs.ts`.
- Știrile în engleză sunt în `src/content/news-en/`, cu același nume de fișier ca știrea românească.
- Documentele (PDF) sunt aceleași ca pentru versiunea română; în engleză sunt marcate „in Romanian”.
