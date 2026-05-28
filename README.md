# Hubcycle — Vanille PM

Application interne Hubcycle pour la gestion du portfolio vanille et des façonniers.

**🌐 Site déployé** : https://vanilla-pm.netlify.app

## Fonctionnalités

### Module Portfolio
- Tri drag & drop des 60 références vanille en catégories personnalisables
- Fiches techniques détaillées (specs, prix, fournisseurs, analyses labo)
- Vue de synthèse "caisses & gousses" pour présentation
- Filtres par stage (S1 à S5, HD) et par type (Seeds, Beans, Powder, Extracts)
- Bouton MAJ Odoo pour récupérer les dernières données

### Module Façonniers
- Dashboard des sous-traitants (Aust & Hachmann, Steripure, Castle Ingredients, APL Vanilla, etc.)
- Carte mondiale interactive (Leaflet.js)
- Fiches détaillées éditables (capacité, délais, rendements, notes)
- Ajout / suppression de façonniers

## Stack technique

- **Frontend** : HTML / CSS / JavaScript pur (single page app)
- **Backend** : Netlify Functions (Node.js serverless)
- **Stockage partagé** : Netlify Blobs (key-value store)
- **Carte** : Leaflet.js + tiles CartoDB Dark Matter
- **Hosting** : Netlify (gratuit, déploiement continu)
- **Source de données** : snapshot Odoo via MCP, rafraîchissement quotidien automatique (7h33 lun-ven)

## Structure du projet

```
hubcycle-vanille-pm/
├── public/
│   └── index.html              # App complète (HTML + CSS + JS embarqués)
├── netlify/
│   └── functions/
│       └── state.mjs           # Backend serverless (lecture/écriture Blobs)
├── netlify.toml                # Config Netlify
└── package.json
```

## Déploiement

```bash
npx netlify-cli deploy --prod --dir=public --functions=netlify/functions
```

## Auteur

Romain Laffont Bassan — Hubcycle (2026)
