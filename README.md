# GroupsApp

Monolithic instant messaging application similar to WhatsApp/Telegram using Node.js, Express, Socket.io, Prisma, and PostgreSQL.

## Requirements
- Node.js 18+
- Docker & Docker Compose

## Quick Start (Docker)

1. Run `docker-compose up -d --build`
2. The API will be available at `http://localhost:3000`

## Local Development (Without Docker)

1. Run `npm install`
2. Start the database (e.g., using `docker-compose up -d db`)
3. Copy `.env.example` to `.env`.
4. Run `npm run db:push` to apply database schemas.
5. Run `npm run db:generate` to generate Prisma Client.
6. Run `npm run dev` to start the development server.

## Features
- Complete REST API for Auth, Users, Groups, Channels, and Files.
- Real-time events using Socket.io for messaging, typing, and presence.
