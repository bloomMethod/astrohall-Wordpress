# AstroHall V.2 — Site web d'astrologie traditionnelle

**AstroHall**

🌐 [Voir le site web](https://bloommethod.github.io/astrohall-Wordpress/)

## 📌 Description

AstroHall V.2 est un projet de refonte et de développement web consistant à créer un site professionnel dédié à l'astrologie traditionnelle, aux consultations personnalisées et aux formations astrologiques.

Le projet repose sur le développement d'un thème WordPress personnalisé, sans constructeur visuel, afin de maîtriser entièrement la structure, le design et les fonctionnalités du site.

L'objectif est de proposer une expérience moderne, immersive et responsive, tout en travaillant sur l'intégration de WordPress, le développement Front-End, la programmation PHP, les API REST et les tests automatisés.

## 🚀 Fonctionnalités

- Site vitrine composé de plusieurs pages : Accueil, Services, Boutique, Formation, À propos et Contact.
- Navigation responsive adaptée aux ordinateurs et aux appareils mobiles.
- Interface personnalisée avec une identité visuelle moderne et immersive.
- Présentation des consultations astrologiques et des formations.
- Génération de cartes natales à partir des données de naissance.
- Récupération des positions planétaires, des maisons et des aspects via une API externe.
- Génération dynamique d'une représentation graphique de la carte natale en SVG.
- Formulaire de contact personnalisé avec validation des données.
- API REST WordPress pour le traitement des formulaires.
- Protection antispam avec honeypot et limitation des requêtes.
- Envoi des demandes par e-mail avec WP Mail SMTP et Brevo.
- Intégration de WooCommerce pour la gestion des produits et du panier.
- Redirection vers les pages de paiement PayPal.
- Métadonnées SEO personnalisées.
- Optimisation du chargement des images.
- Gestion des animations avec prise en compte des préférences de réduction du mouvement.

## 🛠️ Technologies utilisées

- **HTML5** — Structure sémantique des pages.
- **CSS3** — Mise en page, animations et design responsive.
- **JavaScript (ES Modules)** — Interactions, manipulation du DOM et logique Front-End.
- **PHP** — Développement du thème WordPress et des API REST.
- **WordPress** — Gestion du contenu et architecture du site.
- **WooCommerce** — Gestion du catalogue de produits et du panier.
- **PayPal** — Intégration des paiements.
- **WP Mail SMTP / Brevo** — Gestion de l'envoi des e-mails.
- **Jest** — Tests automatisés des fonctionnalités JavaScript.
- **JSDOM** — Simulation de l'environnement DOM pour les tests.
- **Babel** — Transpilation JavaScript.
- **Git / GitHub** — Gestion de versions.

## 📂 Structure du projet

```text
astrohall/
│
├── assets/
│   ├── css/
│   │   └── styles.css
│   │
│   ├── images/
│   │   ├── formacion-astrohall.png
│   │   ├── sarastrologia.jpg
│   │   └── zodiac-wheel.svg
│   │
│   └── js/
│       ├── cart/
│       │   ├── main.js
│       │   └── ui.js
│       │
│       ├── components/
│       │   ├── bookingForm.js
│       │   ├── contactForm.js
│       │   ├── natalChart.js
│       │   ├── natalChartWheel.js
│       │   └── testimonialsSlider.js
│       │
│       └── main.js
│
├── inc/
│   ├── contact-form-api.php
│   └── natal-chart-api.php
│
├── tests/
│   ├── cart/
│   │   ├── main.test.js
│   │   └── ui.test.js
│   │
│   └── components/
│       ├── bookingForm.test.js
│       ├── contactForm.test.js
│       ├── natalChart.test.js
│       ├── natalChartWheel.test.js
│       └── testimonialsSlider.test.js
│
├── babel.config.cjs
├── footer.php
├── functions.php
├── header.php
├── index.php
├── jest.config.cjs
├── package.json
├── package-lock.json
├── page-contacto.php
├── page-formacion.php
├── page-services.php
├── page-sobre-mi.php
├── page-tienda.php
├── page.php
├── single-product.php
├── style.css
└── .gitignore
```

## 💻 Installation

Cloner le dépôt :

```bash
git clone https://github.com/bloomMethod/astrohall-Wordpress.git
```

Accéder au dossier du projet :

```bash
cd astrohall-v2
```

Installer les dépendances :

```bash
npm install
```

Installer et activer WordPress ainsi que WooCommerce dans l'environnement local, puis placer le dossier du thème dans `wp-content/themes/` et l'activer depuis l'administration WordPress.

## ⚙️ Commandes disponibles

**Exécuter les tests automatisés :**

```bash
npm test
```

**Exécuter les tests avec rapport de couverture :**

```bash
npm run test:coverage
```

## 🧪 Tests automatisés

Les tests sont réalisés avec Jest et JSDOM et couvrent les principales fonctionnalités JavaScript :

- Gestion du panier et interactions de l'interface.
- Fonctionnement du formulaire de réservation.
- Validation et soumission du formulaire de contact.
- Génération et traitement des données de carte natale.
- Génération de la roue astrologique en SVG.
- Fonctionnement du carrousel de témoignages.

**Résultats des tests :**

- 7 suites de tests réussies.
- 203 tests réussis.
- 99,28 % de couverture des instructions.
- 90,28 % de couverture des branches.
- 100 % de couverture des fonctions.

## 👨‍💻 Auteur

Ce projet m'a permis de mettre en place :

- Le développement d'un thème WordPress personnalisé sans constructeur visuel.
- L'intégration de templates PHP dans WordPress.
- La manipulation du DOM avec JavaScript et les ES Modules.
- La création et l'intégration d'API REST avec PHP.
- La validation et la sécurisation des données côté serveur.
- L'intégration de WooCommerce et la personnalisation du panier.
- L'intégration de solutions de paiement PayPal.
- La communication avec une API externe pour générer des cartes natales.
- La création dynamique de graphiques SVG.
- L'optimisation du chargement des ressources.
- La mise en place de tests automatisés avec Jest et JSDOM.
- L'organisation du code et la gestion de versions avec Git et GitHub.
