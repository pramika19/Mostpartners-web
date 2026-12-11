# Most Partners website

React + Vite site. Run `npm install`, then `npm run dev` (local) or `npm run build` (production files in `dist/`).

## Where things live (`frontend/`)

```
frontend/
├── index.html            page shell, fonts
├── main.jsx              starts React, loads the stylesheets (order matters)
├── App.jsx               routes: / , /founders , /companies , /investors , /contact (/about redirects home)
├── pages/                one file per page, with its copy and page-only sections
│   ├── Home.jsx
│   ├── Founders.jsx
│   ├── Companies.jsx
│   ├── Investors.jsx
│   └── Contact.jsx
├── components/
│   ├── layout/           on every page: Navbar, Footer, Logo, ScrollRail, Ambient, ScrollManager
│   └── shared/           used by several pages: PageHero, IntroBand, CompaniesRidge (hero mountain),
│                         CompaniesHow, GrowTogether, Timeline, SceneImage, ChoicePill
├── hooks/                scroll reveal, parallax, scroll motion, remembered design switches
├── styles/               global.css, then companies.css, investors.css, founders.css and the *-rich.css files
└── public/images/        photos (.avif, each with a -1100 phone size), overlays (.webp) and icons
```

`design-assets/` holds the original pictures the hero overlays were made from; the site does not load them.
