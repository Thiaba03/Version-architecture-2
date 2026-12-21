# ATELIER — Architecture & Design

Starter React/Vite en JavaScript pour un portfolio de studio d'architecture.

## Installation

```bash
npm install
npm run dev
```

Puis ouvrir l'adresse affichée par Vite (généralement http://localhost:5173).

## Commandes

- `npm run dev` : serveur de développement
- `npm run build` : compilation de production
- `npm run preview` : aperçu de la compilation

## Structure

- `src/components/` : composants globaux indépendants
- `src/pages/` : pages indépendantes
- `src/data/projects.js` : données du portfolio
- `src/animations/` : configuration du défilement et animations globales
- `public/models/` : emplacement des modèles 3D `.glb` / `.gltf`
- `public/images/` : emplacement des images du site

Les fiches distinguent les concours, les concepts et les démonstrations. Compléter les informations manquantes à partir des données validées par le cabinet. Les images distantes nécessitent une connexion Internet.

## Personnalisation

Le nom « ATELIER » est provisoire. Modifie-le dans le header, le footer et `index.html`.
Les styles de chaque composant/page sont isolés dans leur propre fichier `.module.css`.

## Mettre à jour le portfolio

La version actuelle ne comporte pas d’interface d’administration. Les modifications passent par le dépôt source, avec une personne disposant d’un accès en écriture. Ajouter ou modifier une entrée dans `src/data/projects.js` et placer les images locales dans `public/images/`. Vérifier l’intitulé, la localisation, la mission, l’année, le statut et les légendes avant de compiler et redéployer.

## Activer l’envoi du formulaire

Créer un formulaire dans un compte Formspree géré par le cabinet. Valider les adresses de réception dans ce compte, puis configurer les notifications pour les deux boîtes. Si l’offre ne permet qu’une notification, configurer un transfert depuis la boîte principale avec l’accord du cabinet.

Copier l’identifiant public qui suit `https://formspree.io/f/` dans la variable Vite `VITE_FORMSPREE_FORM_ID`. Utiliser `.env.local` pour un essai local ou fournir la variable à la compilation de production. Une clé ou un mot de passe ne doit jamais être utilisé comme valeur. En l’absence d’identifiant, le formulaire reste en démonstration.

Après déploiement, vérifier une soumission de test depuis la page Contact. Contrôler sa présence dans le tableau de bord Formspree et confirmer sa réception dans chacune des deux boîtes.
