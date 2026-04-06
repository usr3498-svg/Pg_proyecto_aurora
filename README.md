Project Aurora

A space 4X strategy game in the style of Civilization, developed by titulo_studio.

Description

Project Aurora is a turn-based strategy game set in space. Players lead stellar civilizations competing for resources in dying galaxies, forging diplomatic alliances, researching technologies, and engaging in tactical battles across the cosmos.

Project Structure
frontend/
├── .angular/
├── .vscode/
├── node_modules/
├── public/
└── src/
    └── app/
        ├── components/
        │   ├── footer/
        │   └── header/
        │       ├── header.css
        │       ├── header.html
        │       ├── header.spec.ts
        │       └── header.ts
        └── pages/
            ├── contact/
            │   ├── contact.css
            │   ├── contact.html
            │   ├── contact.spec.ts
            │   └── contact.ts
            ├── home/
            ├── update/
            │   ├── update.css
            │   ├── update.html
            │   ├── update.spec.ts
            │   └── update.ts
            └── about/
                ├── about.css
                ├── about.html
                ├── about.spec.ts
                └── about.ts
Technologies
Framework: Angular (Standalone Components)
Languages: TypeScript, HTML, CSS
Fonts: Google Fonts (Orbitron, Exo 2, Cinzel, Instrument Serif, DM Sans, Crimson Pro)
Routing: Angular Router with routerLink and routerLinkActive
Pages

Home (/Inicio)
Main page of the project. Entry point for new visitors.

About (/sobre)
Project presentation page, featuring:

Project Aurora universe lore
The four pillars of gameplay: 4X Strategy, Diplomacy, Technology, Combat
Team section with member cards
Space-themed visuals with stars, nebulae, and animated planet

Updates (/actualizaciones)
Chronological log of project changes and news, including:

Alternating image/text timeline styled like a historical chronicle
Version, date, title, description, and tags for each entry
Old map aesthetic with epic typography (Cinzel)

Contact (/contacto)
Contact page with direct links to:

Email
Discord server
Phone number
Telegram channel
Routes (app.routes.ts)
{ path: 'Inicio',         component: Home }
{ path: 'sobre',          component: About }
{ path: 'actualizaciones',component: Update }
{ path: 'contacto',       component: Contact }
Style Conventions
CSS variables are defined in :host within each component (not :root), as Angular encapsulates styles in standalone components.
Each page has its own consistent color palette.
Entry animations use fadeUp / fadeDown with staggered animation-delay.
Adding a New Update

In update.ts, add a new object to the updates array:

updates = [
  {
    version: 'v1.0.0',
    date: 'April 6, 2026',
    title: 'Update Title',
    description: 'Description of what was added or changed.',
    image: 'assets/updates/image-name.jpg',
    tags: ['Tag1', 'Tag2'],
  },
  // ...
];
Installation and Development
# Install dependencies
npm install

# Development server
ng serve

# Production build
ng build
Relevant Changelog
Version	Description
v0.1	Base structure, header and footer
v0.2	Home page (HTML, CSS, TS)
v0.3	Contact page with 4 contact methods
v0.4	Updates page with timeline
v0.5	About page with lore and team
Team

titulo_studio — Direction, design, and development of Project Aurora.

Project Aurora · Active development · titulo_studio © 2026
