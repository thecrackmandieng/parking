# Parking : interface web

Application de réservation de places de parking, avec un espace client et un espace administrateur.

L'interface consomme l'API développée dans un dépôt séparé : [packing-backend](https://github.com/thecrackmandieng/packing-backend).

## Fonctionnalités

- **Client :** liste des parkings, recherche par nom ou par quartier, réservation sur un créneau, suivi et annulation de ses réservations
- **Administrateur :** statistiques, gestion des parkings, des places et des réservations
- Inscription et connexion par jeton JWT, avec retour à la connexion quand la session expire

## Technique

- Angular 18, TypeScript, Chart.js
- Composants autonomes en `OnPush`, état géré avec les Signals, Reactive Forms
- Jeton ajouté aux requêtes par un intercepteur ; les droits sont vérifiés par l'API

## Lancer le projet

Démarrer d'abord l'API sur le port 3000, puis :

```bash
npm ci
npm start
```

L'application est disponible sur http://localhost:4200.

En développement, `proxy.conf.json` redirige `/api` et `/uploads` vers l'API.

## Tests

```bash
npm test
```
