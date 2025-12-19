# Utiliser l'image Node officielle
FROM node:20-alpine

# Définir le répertoire de travail dans le conteneur
WORKDIR /app

# Copier les fichiers package.json et package-lock.json et installer les dépendances
COPY package*.json ./
RUN npm install

# Copier le reste de l'application
COPY . .

# Installer curl pour utiliser wait-for-it.sh
RUN apk add --no-cache curl bash

# Copier le script wait-for-it.sh dans le conteneur
COPY wait-for-it.sh /wait-for-it.sh
RUN chmod +x /wait-for-it.sh

# Exposer le port
EXPOSE 5000

# Démarrer le backend seulement après que MySQL soit prêt
CMD ["./wait-for-it.sh", "db:3306", "--timeout=30", "--strict", "--", "node", "src/server.js"]

