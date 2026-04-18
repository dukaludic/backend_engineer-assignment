FROM node:20

RUN apt-get update && apt-get install -y python3 sqlite3

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "run", "bootstrap"]