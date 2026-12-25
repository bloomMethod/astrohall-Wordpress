# [astrohall-Wordpress](https://bloommethod.github.io/astrohall-Wordpress/)

# AstroHall V.2 — Site web d’astrologie traditionnelle

**AstroHall**

🌐 [Voir le site web](https://astrohall.xyz/)

## 📌 Description

AstroHall V.2 est un projet de développement web dédié à l’astrologie traditionnelle, aux consultations personnalisées, aux formations astrologiques et à la transmission des connaissances astrologiques.

Le projet repose sur le développement d’un thème WordPress personnalisé, sans constructeur visuel, ainsi que sur la création de plugins spécifiques permettant d’étendre les fonctionnalités du site.

L’architecture du dépôt regroupe désormais deux composants principaux :

- **AstroHall Theme** — Thème WordPress personnalisé qui gère l’interface, la navigation et les fonctionnalités principales du site.
- **AstroHall Dictionary** — Plugin WordPress indépendant consacré à la création et à la consultation d’un dictionnaire de concepts astrologiques.

L’objectif est de proposer une expérience moderne, immersive et responsive, tout en maîtrisant l’ensemble de la structure technique : HTML, CSS, JavaScript, PHP, API REST, base de données MySQL et tests automatisés.

## 🚀 Fonctionnalités

### Thème WordPress — AstroHall V.2

- Site vitrine composé de plusieurs pages : Accueil, Services, Boutique, Formation, À propos et Contact.
- Navigation responsive adaptée aux ordinateurs et aux appareils mobiles.
- Interface personnalisée avec une identité visuelle moderne et immersive.
- Présentation des consultations astrologiques et des formations.
- Génération de cartes natales à partir des données de naissance.
- Récupération des positions planétaires, des maisons et des aspects via une API externe.
- Génération dynamique d’une représentation graphique de la carte natale en SVG.
- Formulaire de contact personnalisé avec validation des données.
- API REST WordPress pour le traitement des formulaires.
- Protection antispam avec honeypot et limitation des requêtes.
- Envoi des demandes par e-mail avec WP Mail SMTP et Brevo.
- Intégration de WooCommerce pour la gestion des produits et du panier.
- Redirection vers les pages de paiement PayPal.
- Métadonnées SEO personnalisées.
- Optimisation du chargement des images.
- Gestion des animations avec prise en compte des préférences de réduction du mouvement.

### Plugin WordPress — AstroHall Dictionary

- Plugin WordPress développé spécifiquement pour AstroHall.
- Architecture indépendante du thème afin de séparer les fonctionnalités du dictionnaire de l'interface générale du site.
- Enregistrement d'un shortcode pour intégrer le dictionnaire dans les pages WordPress.
- Interface dédiée à la consultation des concepts astrologiques.
- Gestion des concepts et des catégories astrologiques.
- Stockage des données du dictionnaire dans la base de données WordPress.
- Gestion des données et des fonctionnalités d'administration.
- API dédiée à la récupération et au traitement des données du dictionnaire.
- Système d'importation des concepts astrologiques.
- Chargement indépendant des ressources CSS et JavaScript du dictionnaire.
- Tests automatisés avec Jest.

## 🛠️ Technologies utilisées

- **HTML5** — Structure sémantique des pages.
- **CSS3** — Mise en page, animations et design responsive.
- **JavaScript (ES Modules)** — Interactions, manipulation du DOM et logique Front-End.
- **PHP** — Développement du thème, du plugin et des API REST.
- **MySQL** — Stockage des données WordPress et des concepts astrologiques.
- **WordPress** — Gestion du contenu et architecture du site.
- **WooCommerce** — Gestion du catalogue de produits et du panier.
- **PayPal** — Intégration des paiements.
- **WP Mail SMTP / Brevo** — Gestion de l'envoi des e-mails.
- **API REST WordPress** — Communication entre le Front-End et le Back-End.
- **Jest** — Tests automatisés des fonctionnalités JavaScript.
- **JSDOM** — Simulation de l'environnement DOM pour les tests.
- **Babel** — Transpilation JavaScript.
- **Git / GitHub** — Gestion de versions.

## 📂 Structure du projet

```text
wp-content/
│
├── themes/
│   └── astrohall/
│       │
│       ├── assets/
│       │   ├── css/
│       │   │   └── styles.css
│       │   │
│       │   ├── images/
│       │   │
│       │   └── js/
│       │       ├── cart/
│       │       │   ├── main.js
│       │       │   └── ui.js
│       │       │
│       │       ├── components/
│       │       │   ├── bookingForm.js
│       │       │   ├── contactForm.js
│       │       │   ├── natalChart.js
│       │       │   ├── natalChartWheel.js
│       │       │   └── testimonialsSlider.js
│       │       │
│       │       └── main.js
│       │
│       ├── inc/
│       │   ├── contact-form-api.php
│       │   └── natal-chart-api.php
│       │
│       ├── tests/
│       │   ├── cart/
│       │   │   ├── main.test.js
│       │   │   └── ui.test.js
│       │   │
│       │   └── components/
│       │       ├── bookingForm.test.js
│       │       ├── contactForm.test.js
│       │       ├── natalChart.test.js
│       │       ├── natalChartWheel.test.js
│       │       └── testimonialsSlider.test.js
│       │
│       ├── babel.config.cjs
│       ├── footer.php
│       ├── functions.php
│       ├── header.php
│       ├── index.php
│       ├── jest.config.cjs
│       ├── package.json
│       ├── package-lock.json
│       ├── page-contacto.php
│       ├── page-formacion.php
│       ├── page-services.php
│       ├── page-sobre-mi.php
│       ├── page-tienda.php
│       ├── page.php
│       ├── single-product.php
│       └── style.css
│
├── plugins/
│   └── astrohall-dictionary/
│       │
│       ├── assets/
│       │   ├── css/
│       │   │   └── dictionary.css
│       │   │
│       │   └── js/
│       │       └── dictionary.js
│       │
│       ├── includes/
│       │   ├── admin.php
│       │   ├── api.php
│       │   ├── categories.php
│       │   ├── concepts.php
│       │   ├── database.php
│       │   ├── frontend.php
│       │   └── importer.php
│       │
│       ├── tests/
│       │   └── dictionary.test.js
│       │
│       ├── astrohall-dictionary.php
│       ├── estructura.txt
│       ├── jest.config.js
│       ├── package.json
│       └── package-lock.json
│
└── .gitignore
```

## 💻 Installation

### 1. Cloner le dépôt

```bash
git clone https://github.com/bloomMethod/astrohall-Wordpress.git
```

### 2. Accéder au dossier WordPress

```bash
cd astrohall-Wordpress
```

### 3. Installer WordPress

Installer et configurer WordPress dans un environnement local, puis placer le dépôt dans le répertoire `wp-content` de l'installation.

### 4. Activer le thème

Depuis l'administration WordPress :

- Accéder à **Apparence → Thèmes**.
- Activer le thème **AstroHall**.

### 5. Activer le plugin

Depuis l'administration WordPress :

- Accéder à **Extensions → Extensions installées**.
- Activer **AstroHall Dictionary**.

Le thème et le plugin sont indépendants : le dictionnaire est géré par son propre plugin et peut être intégré dans une page WordPress à l'aide du shortcode :

```text
[astrohall_dictionary]
```

### 6. Installer les dépendances JavaScript

Les dépendances du thème et du plugin sont gérées séparément.

Pour le thème :

```bash
cd themes/astrohall
npm install
```

Pour le plugin :

```bash
cd ../../plugins/astrohall-dictionary
npm install
```

## ⚙️ Commandes disponibles

Les commandes sont exécutées séparément dans chaque projet.

**Thème AstroHall :**

```bash
cd themes/astrohall
```

Exécuter les tests automatisés :

```bash
npm test
```

Exécuter les tests avec rapport de couverture :

```bash
npm run test:coverage
```

**Plugin AstroHall Dictionary :**

```bash
cd plugins/astrohall-dictionary
```

Exécuter les tests automatisés :

```bash
npm test
```

## 🧪 Tests automatisés

### Thème AstroHall

Les tests sont réalisés avec Jest et JSDOM et couvrent les principales fonctionnalités JavaScript :

- Gestion du panier et interactions de l'interface.
- Fonctionnement du formulaire de réservation.
- Validation et soumission du formulaire de contact.
- Génération et traitement des données de carte natale.
- Génération de la roue astrologique en SVG.
- Fonctionnement du carrousel de témoignages.

**Résultats des tests du thème :**

- 7 suites de tests réussies.
- 203 tests réussis.
- 99,28 % de couverture des instructions.
- 90,28 % de couverture des branches.
- 100 % de couverture des fonctions.

### Plugin AstroHall Dictionary

Le plugin dispose de son propre environnement de tests avec Jest et JSDOM.

Les tests sont organisés indépendamment de ceux du thème afin de faciliter la maintenance et l'évolution du dictionnaire.

## 👨‍💻 Auteur

Ce projet m'a permis de mettre en place et d'approfondir :

- Le développement d'un thème WordPress personnalisé sans constructeur visuel.
- L'intégration de templates PHP dans WordPress.
- La création d'un plugin WordPress personnalisé et indépendant.
- La séparation des responsabilités entre thème et plugin.
- La manipulation du DOM avec JavaScript et les ES Modules.
- La création et l'intégration d'API REST avec PHP.
- La validation et la sécurisation des données côté serveur.
- L'intégration de WooCommerce et la personnalisation du panier.
- L'intégration de solutions de paiement PayPal.
- La communication avec une API externe pour générer des cartes natales.
- La création dynamique de graphiques SVG.
- La conception d'un système de gestion de concepts et de catégories astrologiques.
- L'utilisation de PHP et MySQL pour gérer des données personnalisées.
- L'optimisation du chargement des ressources.
- La mise en place de tests automatisés avec Jest et JSDOM.
- L'organisation d'un dépôt Git regroupant plusieurs composants WordPress indépendants.
- La gestion de versions avec Git et GitHub.