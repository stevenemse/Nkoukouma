# N'Koukouma - Application E-commerce de Savons Naturels

## Présentation Générale

**N'Koukouma** est une application e-commerce dédiée à la vente de savons dermatologiques artisanaux fabriqués au Cameroun. L'application permet aux clients de parcourir des produits, ajouter au panier, passer commande via WhatsApp, et suivre leurs commandes. Un panel d'administration permet au gérant de gérer les produits, commandes et paramètres de la boutique.

---

## Stack Technique

| Technologie | Usage |
|-------------|-------|
| **Next.js 16** | Framework React avec App Router |
| **TypeScript** | Langage typé |
| **Tailwind CSS 4** | Framework CSS utility-first |
| **Drizzle ORM** | ORM pour base de données |
| **SQLite** | Base de données (via @kilocode/app-builder-db) |
| **Firebase Auth** | Authentification Google OAuth |
| **JWT (jose)** | Gestion des sessions |
| **bcryptjs** | Hashage des mots de passe |

---

## Structure du Projet

```
src/
├── app/                          # Pages Next.js (App Router)
│   ├── page.tsx                  # Page d'accueil
│   ├── layout.tsx                # Layout principal
│   ├── produits/                 # Catalogue produits
│   ├── panier/                   # Panier et commande
│   ├── commande-confirmee/      # Confirmation commande
│   ├── connexion/                # Page connexion
│   ├── inscription/              # Page inscription
│   ├── profil/                   # Profil utilisateur
│   ├── mes-commandes/            # Historique commandes client
│   ├── admin/                    # Dashboard admin
│   │   ├── commandes/            # Gestion commandes
│   │   ├── produits/             # Gestion produits
│   │   ├── utilisateurs/          # Gestion utilisateurs
│   │   └── parametres/           # Paramètres boutique
│   └── api/                      # Routes API
│       ├── auth/                 # Auth (login, register, google, me, profile)
│       ├── orders/               # Commandes
│       ├── products/             # Produits
│       └── settings/             # Paramètres
├── components/                   # Composants React
│   ├── Navbar.tsx                # Navigation principale
│   ├── Footer.tsx                # Pied de page
│   ├── FloatingCart.tsx          # Panier flottant
│   └── ProductCard.tsx           # Carte produit
├── context/                      # Contextes React
│   ├── AuthContext.tsx           # Gestion auth utilisateur
│   └── CartContext.tsx           # Gestion panier (localStorage)
├── db/                           # Base de données
│   ├── schema.ts                 # Définition tables Drizzle
│   ├── index.ts                  # Client DB
│   └── migrations/               # Migrations
└── lib/                          # Utilitaires
    ├── auth.ts                   # JWT et sessions
    ├── constants.ts              # Constantes (produits, logo)
    ├── seed.ts                   # Initialisation DB
    └── firebase.ts               # Configuration Firebase
```

---

## Base de Données

### Tables

#### `users` - Utilisateurs
| Colonne | Type | Description |
|---------|------|-------------|
| id | INTEGER | ID unique (auto-increment) |
| name | TEXT | Nom complet |
| email | TEXT | Email (unique) |
| phone | TEXT | Téléphone |
| address | TEXT | Adresse |
| passwordHash | TEXT | Mot de passe hashé (nullable) |
| googleUid | TEXT | ID Google OAuth (nullable) |
| role | TEXT | "client" ou "admin" |
| createdAt | INTEGER | Timestamp création |

#### `products` - Produits
| Colonne | Type | Description |
|---------|------|-------------|
| id | INTEGER | ID unique |
| name | TEXT | Nom du produit |
| slug | TEXT | Slug URL (unique) |
| description | TEXT | Description |
| benefits | TEXT | Bienfaits (JSON) |
| price | REAL | Prix en FCS |
| imageUrl | TEXT | URL image |
| stock | INTEGER | Quantité en stock |
| active | BOOLEAN | Produit visible |
| createdAt | INTEGER | Timestamp |
| updatedAt | INTEGER | Timestamp mise à jour |

#### `orders` - Commandes
| Colonne | Type | Description |
|---------|------|-------------|
| id | INTEGER | ID unique |
| userId | INTEGER | Référence utilisateur |
| items | TEXT | Articles commandés (JSON) |
| totalAmount | REAL | Montant total |
| customerName | TEXT | Nom client |
| customerPhone | TEXT | Téléphone client |
| deliveryAddress | TEXT | Adresse livraison |
| status | TEXT | pending/confirmed/shipping/delivered/cancelled |
| whatsappSent | BOOLEAN | Message WhatsApp envoyé |
| notes | TEXT | Notes internes |
| createdAt | INTEGER | Timestamp |
| updatedAt | INTEGER | Timestamp mise à jour |

#### `settings` - Paramètres
| Colonne | Type | Description |
|---------|------|-------------|
| id | INTEGER | ID unique |
| key | TEXT | Clé (unique) |
| value | TEXT | Valeur |
| updatedAt | INTEGER | Timestamp |

---

## Fonctionnalités Utilisateur

### 1. Parcours d'achat
- **Accueil** : Présentation with hero animated, valeurs, produits en avant
- **Catalogue** : Liste des produits with images, prix, benefits
- **Panier** : Gestion quantities, suppression articles, total
- **Commande** : Formulaire with nom, téléphone, adresse → redirection WhatsApp

### 2. Authentication
- **Inscription** : Email/password ou Google OAuth
- **Connexion** : Email/password ou Google OAuth
- **Session** : JWT cookie (7 jours)

### 3. Profil Utilisateur
- Modification nom, téléphone, adresse
- Téléphone pré-rempli dans le formulaire de commande
- Historique de ses commandes

### 4. Commandes
- Chaque client voit uniquement ses commandes
- Statuts : En attente → Confirmée → En livraison → Livrée / Annulée
- Suppression possible pour commandes "En attente" ou "Annulée"
- Redirection WhatsApp avec message pré-rempli contenant :
  - Numéro commande
  - Client
  - Téléphone
  - Adresse
  - Articles
  - Total

---

## Fonctionnalités Admin

### Dashboard
- Statistiques : commandes, revenus, utilisateurs

### Gestion Commandes
- Liste de toutes les commandes (tous clients)
- Filtres par statut
- Modification statut
- Notes internes
- Suppression commandes en attente/annulée

### Gestion Produits
- Liste des produits
- Création nouveau produit
- Modification nom, description, prix, image
- Activation/désactivation produit
- Gestion stock

### Gestion Utilisateurs
- Liste des utilisateurs
- Recherche par email
- Rôle (client/admin)

### Paramètres
- WhatsApp number (pour les commandes)
- Nom de la boutique
- Frais de livraison
- Adresse

---

## Intégrations

### WhatsApp
- Commandes envoyées via `https://wa.me/{numero}?text={message}`
- Message formaté avec tous les détails de la commande
- Numéro configurable dans les paramètres admin

### Google OAuth (Firebase)
- Connexion Google sur pages connexion/inscription
- Compte créé automatiquement si nouveau

---

## Style et Animations

### Animations CSS
- `animate-fade-in-up` : Apparition avec translation
- `animate-float` : Flottement
- `animate-bounce-gentle` : Rebond doux
- `animate-pulse-soft` : Pulsation douce
- `hover-lift` : Élévation au survol
- Smooth scroll global

### Design
- Couleurs : Vert (principal), Orange (accent), Blanc, Gris
- Police : Geist (Next.js)
- Composants : Cards arrondis, ombres, transitions

---

## Déploiement

### Plateforme actuelle (Kilo)
- URL : `https://builder.kiloapps.io/apps/353272e4...`
- Base de données SQLite gérée automatiquement

### Pour Vercel
- Nécessite migration vers PostgreSQL (Neon/Supabase)
- Variables d'environnement : `JWT_SECRET`

---

## Comptes par Défaut

| Rôle | Email | Mot de passe |
|------|-------|--------------|
| Admin | admin@nkoukouma.cm | admin123 |

---

## Flux Utilisateur

```
1. Client visite le site
2. Parcourt les produits
3. Ajoute au panier (localStorage)
4. Se connecte/s'inscrit
5. Va au panier
6. Remplit formulaire (téléphone pré-rempli depuis profil)
7. Valide la commande
8. Redirection WhatsApp avec message
9. Admin reçoit la commande
10. Admin met à jour le statut
11. Client voit le statut dans "Mes commandes"
```

---

## Calendrier de Développement

| Date | Modifications |
|------|---------------|
| 2026-04-13 | Application e-commerce complète |
| 2026-04-14 | Bulle panier flottante + Google OAuth |
| 2026-04-15 | Profil utilisateur + animations + smooth scroll |
| 2026-04-16 | Animations icônes supplémentaires |

---

## Contact & Support

- **WhatsApp** : +237 686 033 789
- **Email** : contact@nkoukouma.com
- **Ville** : Douala, Cameroun
