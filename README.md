# Projet Comptes & Transactions

## Description

Application React + GraphQL pour gérer des comptes et leurs transactions. L'application permet de lister, créer et supprimer des comptes, ainsi qu'ajouter et afficher des transactions (dépôt / retrait).

Le frontend utilise React, Apollo Client et Tailwind CSS. Le backend attendu est une API GraphQL (ex. serveur Apollo) exposant des queries et mutations comme `allComptes`, `saveCompte`, `allTransactions`, `saveTransaction`.

## Prérequis

- Node.js >= 16
- npm (ou yarn)
- Backend GraphQL disponible (par défaut `http://localhost:8091/graphql`)
- IDE (ex : WebStorm, VS Code)

## Installation

1. Cloner le dépôt :

```bash
git clone <repo-url>
cd <repo-folder>
```

2. Installer les dépendances :

```bash
npm install
# ou
# yarn
```

## Configuration

Créer un fichier `.env` à la racine du projet (ou définir les variables d'environnement) et ajouter l'URL du backend GraphQL :

```env
REACT_APP_GRAPHQL_URL=http://localhost:8091/graphql
```

Notes :
- Le projet utilise `process.env.REACT_APP_GRAPHQL_URL` dans la configuration Apollo si défini.
- Si vous utilisez un autre bundler (Vite, Next.js), adaptez la variable d'environnement (`VITE_GRAPHQL_URL`, etc.).

## Scripts utiles

- Démarrer en développement :

```bash
npm start
# ou
npm run dev
```

- Build production :

```bash
npm run build
```

- Tests (si présents) :

```bash
npm test
```

## Dépendances principales

- react, react-dom
- @apollo/client, graphql
- tailwindcss (UI)
- @headlessui/react, @heroicons/react
- typescript (si le projet utilise des .ts/.tsx)

(Consultez `package.json` pour la liste complète et les versions.)

## GraphQL — conventions et exemples

Exemples de queries/mutations attendues côté serveur :

- Query pour récupérer les transactions :

```graphql
query GetAllTransactions {
  allTransactions {
    id
    montant
    type
    date
    compte { id }
  }
}
```

- Mutation pour créer un compte :

```graphql
mutation SaveCompte($compte: CompteRequest!) {
  saveCompte(compte: $compte) {
    id
    solde
    dateCreation
    type
  }
}
```

- Mutation pour créer une transaction (exemple envoyé depuis le frontend) :

```graphql
mutation SaveTransaction($transaction: TransactionRequest!) {
  saveTransaction(transaction: $transaction) {
    id
    montant
    type
    date
    compte { id }
  }
}
```

Exemple d'envoi depuis le frontend (format variables) :

```json
{
  "transaction": {
    "montant": 800,
    "type": "RETRAIT",
    "date": "2025-10-30",
    "compte": { "id": "1" }
  }
}
```

Remarque : certains backends attendent `transaction: { compte: { id } }`, d'autres `compteId: "1"` — vérifiez le schéma GraphQL du serveur et adaptez la mutation / la forme des variables côté client.

## CORS

Si le frontend (http://localhost:3000) et le backend (http://localhost:8091) sont sur des ports différents, le serveur GraphQL doit autoriser l'origine et les en-têtes CORS. Exemple côté Express + Apollo :

```javascript
// express + cors (extrait)
const cors = require('cors');
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
```

Ou, si vous utilisez `startStandaloneServer` d'`@apollo/server` :

```javascript
startStandaloneServer(server, {
  listen: { port: 8091 },
  cors: { origin: 'http://localhost:3000', credentials: true },
});
```

Si CORS n'est pas configuré correctement, le navigateur bloquera les requêtes (erreur `No 'Access-Control-Allow-Origin' header`).

## Fonctionnalités du frontend

- Liste des comptes : affichage de `id`, `solde`, `dateCreation`, `type`.
- Création de compte via formulaire modal (avec `useMutation` puis `refetch()` ou update du cache).
- Ajout de transaction lié à un compte (bouton "Ajouter transaction" dans la ligne du compte).
- Liste des transactions : affichage de `id`, `montant`, `type`, `date`.
- Navigation via `react-router-dom` (routes `/comptes`, `/transactions`, `/comptes/create`).

## Debug / Vérifications courantes

- Liste vide : ouvrir l'onglet Réseau (Network) → vérifier la réponse JSON pour `GetAllTransactions`.
- Erreur 400/Validation : adapter la forme des variables envoyées à la mutation pour respecter le schéma server-side.
- Erreur `Could not find "client" in the context` : vérifier que le composant racine est enveloppé dans `<ApolloProvider client={client}>`.
- Erreur CORS : configurer CORS sur le backend ou utiliser un `proxy` en dev (`package.json` -> `proxy: "http://localhost:8091"`).

## Contribution & bonnes pratiques

- Respecter les types définis dans `src/graphql/interfaces.ts` si vous utilisez TypeScript.
- Lancer les tests et le linter avant de soumettre une PR.
- Documenter toute modification du schéma GraphQL dans le README.

## Licence

Ce projet n'a pas de licence définie. Ajouter une licence (ex : MIT) si vous souhaitez le rendre open-source.

## Auteur

- Projet créé pour le TP d'architecture des composants. Ajouter ici votre nom si vous le souhaitez.

## Captures d'écran
<img width="1663" height="927" alt="Tp15-1" src="https://github.com/user-attachments/assets/1951de07-8fa3-4667-97e6-3bec27a668c2" />
<img width="1119" height="692" alt="tp15-2" src="https://github.com/user-attachments/assets/b7d3b66b-438a-4657-96a5-0ddbe65e81e1" />
<img width="931" height="577" alt="tp15-3" src="https://github.com/user-attachments/assets/884225d9-2ca2-4f55-8208-99d90f067299" />
<img width="1672" height="919" alt="tp15-4" src="https://github.com/user-attachments/assets/344d004d-3700-4564-98b2-e873ac20d6b2" />

## Démo
https://github.com/user-attachments/assets/578213b2-9071-480a-8e88-230baf5e10a4



