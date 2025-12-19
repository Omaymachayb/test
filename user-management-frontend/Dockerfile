# Étape 1 : Builder l'application Vite
FROM node:20-alpine AS build

WORKDIR /app

# Copier package.json et package-lock.json
COPY package*.json ./

# Installer les dépendances
RUN npm install

# Copier le reste du code
COPY . .

# Builder l'application pour la production
RUN npm run build

# Étape 2 : Serveur Nginx pour le front-end
FROM nginx:alpine

# Copier le build depuis l'étape 1 (dist pour Vite)
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
