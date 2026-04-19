# FDBH 2026 — Guide de déploiement

Console de gestion pour **La Fête du Bout du Haut 2026** — Gremevilliers, 25 & 26 juillet 2026.
Stack : **React + Vite + PWA** (bundle < 200 ko gz). Zéro dépendance superflue. Auto-hébergeable.

## Sommaire
- [Architecture](#architecture)
- [Développement local](#développement-local)
- [Déploiement one-click](#déploiement-one-click)
- [Auto-hébergement Docker](#auto-hébergement-docker)
- [Migration vers Supabase](#migration-vers-supabase)
- [Sobriété numérique](#sobriété-numérique)

---

## Architecture

```
src/
├── App.jsx                  # Routes + garde d'authentification
├── main.jsx                 # Entrée
├── index.css                # Thème sombre (tokens CSS variables)
├── auth/
│   ├── AuthContext.jsx      # Contexte Auth, rôles (admin/pole/benevole)
│   └── ProtectedRoute.jsx   # Garde par rôle
├── components/
│   └── Navigation.jsx       # Barre de nav responsive
├── pages/
│   ├── Login.jsx
│   ├── Dashboard.jsx        # KPI + alertes
│   ├── Volunteers.jsx       # Planning par zones/créneaux
│   ├── Stock.jsx            # Inventaire + alertes de seuil
│   ├── Budget.jsx           # Suivi dépenses/recettes
│   ├── Artists.jsx          # Feuilles de route
│   └── ArtistDetail.jsx     # Détail artiste (R-Wan spotlight)
├── data/
│   └── seed.js              # Données de référence (artistes, zones, budget)
└── utils/
    ├── storage.js           # Persistance localStorage (hook useStore)
    └── format.js            # Helpers €, %, sum

supabase/
└── schema.sql               # Schéma Postgres + RLS pour passage en prod
```

## Développement local

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # Bundle de production → dist/
npm run preview    # Prévisualiser le build
```

### Comptes de démo
| Email              | Mot de passe | Rôle                  |
|--------------------|--------------|-----------------------|
| admin@fdbh.fr      | admin        | Administrateur        |
| pole@fdbh.fr       | pole         | Responsable de pôle   |
| benevole@fdbh.fr   | benevole     | Bénévole              |

> ⚠️ Ces comptes sont **purement front** (démo). En production, activer Supabase Auth (section dédiée).

## Déploiement one-click

### Vercel
```bash
npm i -g vercel
vercel --prod
```
Configuration : aucune — Vercel détecte Vite automatiquement.

### Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```
Build command : `npm run build` · Publish directory : `dist`.

### Cloudflare Pages
- Connect repo, **build command** `npm run build`, **output** `dist`.
- Activer « Full Brotli » pour une empreinte minimale.

## Auto-hébergement Docker

Petit conteneur statique avec Nginx (≈ 25 Mo d'image).

```dockerfile
# Dockerfile
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:1.27-alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
```

```nginx
# nginx.conf
server {
  listen 80;
  gzip on;
  gzip_types text/css application/javascript application/json image/svg+xml;
  root /usr/share/nginx/html;
  index index.html;
  location / {
    try_files $uri $uri/ /index.html;
  }
  location ~* \.(js|css|svg|woff2|png)$ {
    add_header Cache-Control "public, max-age=31536000, immutable";
  }
}
```

```bash
docker build -t fdbh-2026 .
docker run -d -p 80:80 --restart unless-stopped --name fdbh fdbh-2026
```

À héberger idéalement sur un **VPS vert** (Infomaniak, Hetzner alimentation renouvelable, OVHcloud Gravelines).

## Migration vers Supabase

1. Créer un projet Supabase (offre gratuite suffit).
2. Coller `supabase/schema.sql` dans l'éditeur SQL → exécuter.
3. Ajouter les variables dans un fichier `.env` :
   ```
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJ...
   ```
4. Remplacer le contenu de `src/utils/storage.js` par un client Supabase :
   ```js
   import { createClient } from '@supabase/supabase-js'
   export const sb = createClient(
     import.meta.env.VITE_SUPABASE_URL,
     import.meta.env.VITE_SUPABASE_ANON_KEY,
   )
   ```
5. Dans chaque page, remplacer `useStore('key', seed)` par un `useEffect` + `sb.from('table').select()`. Les noms de tables correspondent au schéma fourni.
6. Dans `AuthContext.jsx`, brancher `sb.auth.signInWithPassword` et lire le rôle depuis `profiles`.

Les règles **RLS** du schéma appliquent déjà la sécurité par rôle côté serveur (admin : tout ; pôle : gestion opérationnelle ; bénévole : lecture).

## Sobriété numérique

- **Dark mode par défaut** — économie d'énergie sur écrans OLED.
- Pas de framework CSS lourd (Tailwind/MUI écartés), tokens CSS natifs.
- `vite-plugin-pwa` → assets mis en cache, fonctionne **hors-ligne** sur site (4G/5G instable).
- Préférer un hébergement sur datacenter bas carbone (scores > 80 sur [The Green Web Foundation](https://www.thegreenwebfoundation.org/)).
- Bundle final inférieur à **200 ko gzippé** — chargement < 1s sur 3G.
- Aucune fonte Google Fonts : `system-ui` (zéro requête externe).
- Pas de tracker, pas de tiers — RGPD "by design".

---

## Rôles et permissions

| Action                          | Admin | Pôle | Bénévole |
|---------------------------------|:-----:|:----:|:--------:|
| Voir le tableau de bord         | ✅    | ✅   | ✅       |
| Consulter planning bénévoles    | ✅    | ✅   | ✅       |
| Modifier planning bénévoles     | ✅    | ✅   | ❌       |
| Mettre à jour le stock          | ✅    | ✅   | ❌       |
| Accéder au budget               | ✅    | ✅   | ❌       |
| Modifier le budget              | ✅    | ❌   | ❌       |
| Gérer les artistes              | ✅    | ❌   | ❌       |
