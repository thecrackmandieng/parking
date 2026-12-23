# Parking : interface web

Maquette fonctionnelle d'une application de réservation de places de parking, avec un espace client et un espace administrateur.

L'interface utilise des données de démonstration. Elle n'est pas encore reliée à l'API, développée dans un dépôt séparé : [packing-backend](https://github.com/thecrackmandieng/packing-backend).

## Fonctionnalités

- **Client :** liste des parkings, recherche par nom ou par quartier, détail et réservation d'une place
- **Administrateur :** tableau de bord, gestion des parkings, des places et des réservations
- Accès à l'espace administrateur contrôlé par un guard selon le rôle

## Technique

Angular 18, TypeScript, Chart.js

## Lancer le projet

```bash
npm ci
npm start
```

L'application est disponible sur http://localhost:4200.

## Limites connues

- La connexion utilise des comptes de démonstration écrits dans le code ; elle ne protège aucune donnée réelle.
- L'inscription n'enregistre pas encore de compte.
