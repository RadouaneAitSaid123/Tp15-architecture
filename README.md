# Projet Comptes & Transactions

## Description
Application React/TypeScript pour gérer des comptes et leurs transactions via une API GraphQL. Interfaces pour afficher/créer des comptes, ajouter/lister des transactions.

## Prérequis
- Node.js >= 16
- npm (ou yarn)
- Backend GraphQL disponible (par défaut `http://localhost:8091/graphql`)
- IDE (ex : WebStorm)

## Installation
1. Cloner le dépôt :
   ```bash
   git clone <repo-url>
   cd <repo-folder>
2. Installer les dépendances:  nmp install

## Script utiles
1. Démarrer en développement: npm start ou npm run dev

## Dépendances principales
-react, react-dom
-typescript
-@apollo/client, graphql
-tailwindcss
-@headlessui/react, @heroicons/react

## Fonctionnalités
Liste des comptes (Comptes) : affichage de id, solde, dateCreation, type.
Création de compte via formulaire modal.
Ajout de transaction lié à un compte (dépôt / retrait).
Liste des transactions (Transactions) : affichage de id, montant, type, date.
Rafraîchissement des listes après mutation (refetch ou mise à jour du cache Apollo).
Validation basique des formulaires et messages d'erreur.

## Réalisation

