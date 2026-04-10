# 🏢 S.C.I. SANOGO — Site Web Immobilier

Site web professionnel Next.js pour S.C.I. SANOGO, agence immobilière à Abidjan fondée en 1980.

---

## 🚀 Démarrage rapide

### Prérequis
- Node.js 18+ installé
- npm ou yarn

### Installation

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer en mode développement
npm run dev

# 3. Ouvrir dans le navigateur
# http://localhost:3000
```

---

## 🖼️ Comment ajouter vos photos

Placez vos images dans le dossier `/public/images/` avec ces noms exacts :

| Nom de fichier | Section | Description |
|---|---|---|
| `hero.jpg` | Hero | Photo principale (façade moderne, résidence, vue aérienne Abidjan) — idéalement 1920×1080px |
| `about.jpg` | À propos | Photo de l'immeuble ou de l'équipe — format portrait recommandé |
| `property-1.jpg` | Biens | Appartement Cocody |
| `property-2.jpg` | Biens | Studio Plateau |
| `property-3.jpg` | Biens | Villa Marcory |
| `property-4.jpg` | Biens | Appartement Yopougon |
| `property-5.jpg` | Biens | Duplex Deux-Plateaux |
| `property-6.jpg` | Biens | Appartement Treichville |
| `gallery-1.jpg` | Galerie | Grande image (salon, vue principale) — format 2:1 |
| `gallery-2.jpg` | Galerie | Cuisine |
| `gallery-3.jpg` | Galerie | Chambre |
| `gallery-4.jpg` | Galerie | Salle de bain |
| `gallery-5.jpg` | Galerie | Vue extérieure |
| `gallery-6.jpg` | Galerie | Terrasse — format 2:1 |

> **Astuce** : Formats acceptés : `.jpg`, `.jpeg`, `.png`, `.webp`. Compressez vos images sur [squoosh.app](https://squoosh.app) pour de meilleures performances.

---

## ✏️ Personnalisation

### Modifier les liens réseaux sociaux
Fichier : `app/components/Footer.tsx` et `app/components/FloatingButtons.tsx`

Remplacez les URLs :
```
https://facebook.com  →  https://facebook.com/VOTRE_PAGE
https://instagram.com →  https://instagram.com/VOTRE_COMPTE
https://wa.me/2250700889899  →  votre numéro WhatsApp
```

### Modifier les biens immobiliers
Fichier : `app/components/Properties.tsx`

Éditez le tableau `properties` avec vos vrais biens, prix et descriptions.

### Modifier les témoignages
Fichier : `app/components/Testimonials.tsx`

Éditez le tableau `testimonials` avec de vrais avis clients.

### Connecter le formulaire de contact
Fichier : `app/components/Contact.tsx`

Dans la fonction `handleSubmit`, remplacez le commentaire par votre logique :
```typescript
const handleSubmit = async (ev: React.FormEvent) => {
  ev.preventDefault();
  // Exemple avec EmailJS, Formspree, ou votre API :
  await fetch('/api/contact', {
    method: 'POST',
    body: JSON.stringify(form),
  });
  setSent(true);
};
```

---

## 🌐 Déploiement

### Option 1 — Vercel (Recommandé, gratuit)

```bash
# Installer Vercel CLI
npm install -g vercel

# Déployer
vercel

# Suivre les instructions et lier votre domaine
```

### Option 2 — Netlify

```bash
npm run build
# Uploader le dossier .next sur netlify.com
```

### Option 3 — Serveur VPS

```bash
npm run build
npm start   # Lance sur le port 3000

# Configurer Nginx comme reverse proxy vers port 3000
```

---

## 📁 Structure du projet

```
sci-sanogo/
├── app/
│   ├── components/
│   │   ├── Navbar.tsx          # Navigation fixe avec menu mobile
│   │   ├── Hero.tsx            # Section héro avec animations
│   │   ├── About.tsx           # Histoire de l'entreprise
│   │   ├── Services.tsx        # Services avec cartes
│   │   ├── Properties.tsx      # Grille des biens immobiliers
│   │   ├── Gallery.tsx         # Galerie photos avec hover
│   │   ├── WhyUs.tsx           # Pourquoi nous choisir
│   │   ├── Testimonials.tsx    # Avis clients
│   │   ├── Contact.tsx         # Formulaire + carte + coordonnées
│   │   ├── Footer.tsx          # Pied de page complet
│   │   └── FloatingButtons.tsx # Boutons flottants (WhatsApp, Instagram, FB)
│   ├── globals.css             # Variables CSS et styles globaux
│   ├── layout.tsx              # Layout racine + SEO metadata
│   └── page.tsx                # Page d'accueil principale
├── public/
│   └── images/                 # ← Placez vos photos ici
└── README.md
```

---

## 🎨 Design

- **Police titres** : Cormorant Garamond (serif élégant)
- **Police corps** : Outfit (lisible et moderne)
- **Couleur principale** : Vert foncé `#1a3d23`
- **Accent** : Or `#c9973a`
- **Fond** : Crème `#faf7f2`

---

## 📞 Contact Développeur

Pour toute modification ou maintenance du site, référez-vous à la documentation Next.js : [nextjs.org/docs](https://nextjs.org/docs)
