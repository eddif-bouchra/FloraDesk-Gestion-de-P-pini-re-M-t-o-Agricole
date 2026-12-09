Projet FloraDesk 
Description du projet
FloraDesk est une application web de gestion de pépinière. Elle permet de consulter et de gérer un inventaire de plantes ornementales, aromatiques et fruitières depuis une interface simple et responsive.

Le projet vise à faciliter le suivi quotidien des stocks, à repérer rapidement les plantes en stock critique et à consulter les conditions météorologiques d'une ville afin de mieux suivre l'environnement de la pépinière.
Objectifs du projet
- Centraliser les informations des plantes dans un inventaire.
- Simplifier l'ajout, la modification et la suppression des plantes.
- Suivre les quantités disponibles et la valeur du stock.
- Rechercher, filtrer et trier rapidement les plantes.
- Consulter la météo d'une ville à partir de l'API Open-Meteo.
Technologies utilisées
- HTML5 : structure sémantique des pages et des formulaires.
- Tailwind CSS : mise en page, styles et conception responsive.
- JavaScript Vanilla (ES6+) : logique de l'application, manipulation du DOM, événements et modules JavaScript.
- Fetch API : chargement des plantes depuis le fichier JSON et récupération des données météo.
- Open-Meteo API : géolocalisation d'une ville et consultation des conditions météo.
- Git et GitHub : gestion des versions et hébergement du code source.
Fonctionnalités principales
Tableau de bord
- Affichage du nombre total de références.
- Calcul de la quantité globale en stock.
- Calcul de la valeur financière totale de l'inventaire (prix unitaire × quantité).
- Affichage d'un badge « Stock critique » lorsque la quantité est inférieure ou égale à 5.
Gestion de l'inventaire
- Chargement des plantes depuis data/plants.json.
- Affichage des plantes sous forme de cartes.
- Ajout d'une nouvelle plante.
- Modification des informations d'une plante dans le formulaire.
- Suppression d'une plante avec confirmation.
- Validation des champs du formulaire avec des expressions régulières (Regex).
Recherche, filtrage et tri
- Recherche par nom commun ou nom scientifique.
- Filtrage des plantes par catégorie.
- Tri par nom (A-Z et Z-A).
- Tri par prix (croissant et décroissant).
- Tri par quantité en stock (croissant et décroissant).
Météo
- Recherche d'une ville saisie par l'utilisateur.
- Récupération des coordonnées de la ville avec le service de géocodage Open-Meteo.
- Affichage de la température actuelle, de la vitesse du vent et des précipitations.


Inventaire des plantes

Formulaire d'ajout et de modification

Météo

Architecture du projet
L'arborescence ci-dessous correspond à l'organisation actuelle des fichiers JavaScript et des ressources présentés dans le projet.
FloraDesk/
├── img/
│       └──plante.png
│         
├── data/
│   └── plants.json
├── js/
│   ├── app.js
│   ├── plants.js
│   ├── search.js
│   ├── filter.js
│   ├── ajouter.js
│   └── validation.js
├── src/
│   ├── input.css
│   └── output.css
├── index.html
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
Rôle des principaux fichiers :
- js/app.js : point d'entrée JavaScript. Il relie les fonctionnalités, gère les événements, les KPIs et les opérations sur l'inventaire.
- js/plants.js : chargement des plantes, création des cartes et récupération des données météo.
- js/search.js : recherche par nom commun ou scientifique.
- js/filter.js : filtrage par catégorie et fonctions de tri.
- js/ajouter.js : ouverture et fermeture de la fenêtre modale d'ajout.
- js/validation.js : règles de validation des champs avec Regex.
- data/plants.json : données initiales de l'inventaire.
- src/input.css : fichier CSS source contenant l'import Tailwind.
- src/output.css : fichier CSS généré par Tailwind et utilisé par index.html.
Installation et configuration
1. Récupérer le projet
2. Installer les dépendances
Si le fichier package.json existe déjà :
npm install
Pour initialiser Tailwind CSS dans un nouveau projet, les commandes utilisées sont :
npm init -y
npm install tailwindcss @tailwindcss/cli
3. Configurer Tailwind CSS
Dans src/input.css, ajoutez :
@import "tailwindcss";
Dans package.json, configurez les scripts suivants dans la propriété scripts :
{
  "scripts": {
    "dev": "npx @tailwindcss/cli -i ./src/input.css -o ./src/output.css --watch",
    "build": "npx @tailwindcss/cli -i ./src/input.css -o ./src/output.css --minify"
  }
}
Si le fichier contient déjà d'autres scripts, ajoutez dev et build sans supprimer les scripts existants.
4. Compiler le CSS
Dans un terminal ouvert à la racine du projet, lancez :
npm run dev
Cette commande surveille les fichiers et actualise src/output.css lors des changements de styles.

Pour générer une version minifiée du CSS :
npm run build
5. Lancer l'application
Comme l'application utilise des modules JavaScript et fetch() pour charger data/plants.json, ouvrez-la avec un serveur local HTTP, et non directement avec le protocole file://.

Par exemple, avec l'extension Live Server de Visual Studio Code :
1. Ouvrez le dossier FloraDesk dans Visual Studio Code.
2. Laissez npm run dev actif dans un terminal.
3. Faites un clic droit sur index.html.
4. Sélectionnez Open with Live Server.
L'application s'ouvrira dans le navigateur.
Remarques sur les données
Les plantes initiales sont chargées depuis data/plants.json. Dans la version actuelle, les ajouts, modifications et suppressions sont effectués dans le tableau JavaScript en mémoire. Ils ne sont donc pas conservés après le rechargement de la page. La persistance avec localStorage pourra être ajoutée dans une évolution future.
Améliorations possibles
- Ajouter la persistance des modifications avec localStorage.
- Enregistrer la dernière ville recherchée.
- Ajouter un suivi des dates d'arrosage.
- Proposer des conseils d'entretien dynamiques selon les conditions météo.
- Ajouter un module de vente rapide et le calcul du chiffre d'affaires.
- Permettre l'exportation de l'inventaire au format CSV.
- Déployer l'application en ligne.
Lancement et utilisation
1. Lancer la compilation Tailwind avec npm run dev.
2. Ouvrir index.html avec Live Server.
3. Consulter les indicateurs du tableau de bord.
4. Rechercher, filtrer ou trier les plantes de l'inventaire.
5. Utiliser Ajouter une plante pour créer une fiche, ou les boutons de chaque carte pour modifier ou supprimer une plante.
6. Saisir le nom d'une ville dans la zone météo pour consulter les conditions actuelles.
Auteur
Bouchra Eddif

Projet réalisé dans le cadre de la formation YouCode.