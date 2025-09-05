# Description

## Run in dev

1. Clone the repository
2. Create a copy of ```.env.template``` and rename it to ```.env``` and change the enviroment variables
3. Install dependencies ```npm install```
4. Set up data base ```docker compose up -d```
5. Run the Prisma Migrations ```npx prisma migrate dev```
6. Execute seed ```npm run seed```
7. Run the project ```npm run dev```


## Run in prod

