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

## De completat
- Documentele PDF (admitere, planuri de învățământ, orare) încă trimit spre paginile site-ului vechi.
  La migrare, puneți PDF-urile în `public/docs/` și actualizați link-urile.
- Pagina de licență conține o listă generală de discipline; înlocuiți-o cu planul de învățământ real.
- Data știrii „Admitere 2026” (1 martie) este provizorie.
- Adresa `ionela.maniua@ulbsibiu.ro` e preluată exact de pe site-ul vechi (posibil greșeală de tipar).
