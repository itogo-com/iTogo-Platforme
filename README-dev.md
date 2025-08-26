# Developer README

## Prérequis
- Node.js 18+
- PostgreSQL
- npm / yarn

## Structure recommandée
- /frontend - React app
- /backend - Express API
- /migrations - DB migrations

## Lancer en local (exemple)
1. Cloner le repo
2. Créer .env avec variables nécessaires
3. Lancer backend: `cd backend && npm ci && npm run dev`
4. Lancer frontend: `cd frontend && npm ci && npm start`
