
# 🌱 FloraDesk – Gestion de Pépinière & Smart Farming

## 📌 Description

FloraDesk est une application web Front-End développée en JavaScript Vanilla pour faciliter la gestion d'une pépinière.

Elle permet de gérer l'inventaire des plantes, suivre les stocks, consulter des statistiques dynamiques et afficher les conditions météorologiques selon la ville sélectionnée grâce à l'API Open-Meteo.

L'objectif est de digitaliser la gestion quotidienne d'une pépinière et de faciliter la prise de décision.

## 🎯 Objectifs du projet

- Digitaliser la gestion de l'inventaire.
- Faciliter le suivi des stocks des plantes.
- Identifier rapidement les stocks critiques.
- Consulter les conditions météorologiques.
- Afficher des statistiques en temps réel.
- Proposer une interface responsive et intuitive.

## ✨ Fonctionnalités

### 📊 Dashboard & KPIs
- Nombre total de références de plantes.
- Quantité totale des plantes en stock.
- Valeur financière totale de l'inventaire en DH.
- Mise à jour dynamique des statistiques.

### 🌱 Gestion des plantes (CRUD)
- Ajouter une nouvelle plante.
- Afficher la liste des plantes.
- Modifier les informations d'une plante.
- Supprimer une plante avec confirmation.
- Chargement initial des données depuis un fichier JSON.

### ⚠️ Gestion du stock critique
- Détection automatique des plantes ayant un stock inférieur ou égal à 5.
- Affichage d'un badge "Stock critique".
- Identification rapide des plantes à réapprovisionner.

### 🔍 Recherche, filtrage et tri
- Recherche par nom commun ou scientifique.
- Filtrage par catégorie.
- Tri par nom (A-Z / Z-A).
- Tri par prix croissant ou décroissant.
- Tri par quantité en stock.
- Gestion des résultats vides (Empty State).

### 🌦️ Météo agricole
- Recherche ou sélection d'une ville.
- Affichage de la température actuelle.
- Affichage de la vitesse du vent.
- Affichage des précipitations.
- Conseils d'entretien et d'arrosage.
- Gestion du chargement et des erreurs API.

### ✅ Validation des formulaires
- Validation des champs avec Regex.
- Vérification des noms.
- Vérification des prix positifs.
- Vérification des quantités entières.
- Validation des URLs des images.

## 🛠️ Technologies utilisées

| Technologie | Utilisation |
|---|---|
| HTML5 | Structure de l'application |
| CSS3 | Design et responsive |
| JavaScript ES6+ | Logique et interactions |
| DOM Manipulation | Mise à jour dynamique |
| Fetch API | Récupération des données |
| JSON | Données initiales des plantes |
| Open-Meteo API | Données météorologiques |
| Git & GitHub | Gestion de versions |

## 📂 Structure du projet

```text
FloraDesk/
│
├── index.html
│
├── assets/
│   ├── css/
│   │   └── style.css
│   │
│   ├── js/
│   │   ├── index.js
│   │   ├── inventaire.js
│   │
│   └── images/
│
├── data/
│   └── plants.json
│
├── README.md
└── .gitignore
```

## ⚙️ Installation et lancement

### 1. Cloner le projet

```bash
git clone https://github.com/hiba-zakif/FloraDesk-Gestion-de-Pepiniere-et-Meteo-Agricole.git
```

### 2. Accéder au dossier

```bash
cd FloraDesk-Gestion-de-Pepiniere-et-Meteo-Agricole
```

### 3. Ouvrir le projet

Ouvrir le dossier dans Visual Studio Code.

### 4. Lancer l'application

Utiliser l'extension Live Server :

- Ouvrir le fichier `index.html`.
- Cliquer sur "Open with Live Server".
- L'application s'ouvrira automatiquement dans le navigateur.

## 📊 Gestion du projet avec Jira

Le développement de SérieScope est organisé avec Jira afin de planifier les tâches et de suivre leur progression.

### Organisation Kanban

Le board Jira utilise quatre statuts :

- **À faire :** tâches à réaliser.
- **En cours :** tâches en développement.
- **En revue :** tâches en attente de vérification.
- **Terminé :** tâches finalisées.

### Tâches principales
![la liste des taches](./assets/img/jira.png)

## 🌍 API utilisée

### Open-Meteo API

FloraDesk utilise l'API Open-Meteo pour récupérer les informations météorologiques.

- API Weather : https://open-meteo.com/en/docs
- API Geocoding : https://open-meteo.com/en/docs/geocoding-api

Cette API permet de récupérer les données météo selon les coordonnées géographiques de la ville sélectionnée, sans clé API.

## 📸 Captures d'écran

Ajoutez ici les captures d'écran de votre application.

### Dashboard
![Dashboard](assets/images/image4.png)

### Inventaire des plantes
![Inventory](assets/images/image5.png)

## 🔗 Liens du projet

- 🐙 **Repository GitHub :** [Voir le code source](https://github.com/hiba-zakif/FloraDesk-Gestion-de-Pepiniere-et-Meteo-Agricole.git)
- 🌐 **Live Demo :**[voir live demo](https://hiba-zakif.github.io/FloraDesk-Gestion-de-Pepiniere-et-Meteo-Agricole/).
- 📊 **Board Jira :** [voir jira](https://zakifhiba.atlassian.net/jira/software/projects/FGDPMA/boards/38?filter=&groupBy=none&atlOrigin=eyJpIjoiOWMyZjc4NDEyMWY0NGIwMTg2M2YzM2E4ZDA1ZjU5NGYiLCJwIjoiaiJ9).

## 🚀 Améliorations futures

- Sauvegarde des données avec LocalStorage.
- Historique des arrosages.
- Gestion des ventes.
- Exportation de l'inventaire en CSV.
- Notifications automatiques de stock critique.
- Déploiement en ligne.

## 👨‍💻 Auteur

**Nom :** Hiba Zakif

**Formation :** YouCode

**Année :** 2026 - 2027

**Projet :** FloraDesk – Gestion de Pépinière & Smart Farming

---

⭐ FloraDesk – Cultivons intelligemment, gérons efficacement ! 🌱
