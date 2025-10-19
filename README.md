# ARI Web Application

This repository now contains a modern full-stack web application built with a Vite-powered
React front end that embeds a Vue-powered widget and a Node.js back end that talks to a
MySQL database. The original desktop project has been replaced to align with the new stack
requested.

## Project Structure

```
backend/   # Express REST API server that connects to MySQL
frontend/  # Vite application using React + Vue custom element
```

## Getting Started

### Prerequisites

* Node.js 18+
* npm 9+
* A running MySQL 8 database (Docker instructions are included below)

### Environment variables

Copy the example file and fill in the connection details for your MySQL server:

```
cp backend/.env.example backend/.env
```

```
DB_HOST=localhost
DB_PORT=3306
DB_USER=ari
DB_PASSWORD=ari_password
DB_NAME=ari
```

### Install dependencies

Install the front end dependencies:

```
cd frontend
npm install
```

Install the back end dependencies:

```
cd ../backend
npm install
```

### Database bootstrap (optional)

You can spin up a local MySQL server with Docker using the provided compose file:

```
docker compose up -d
```

Then run the SQL bootstrap script to create tables and seed demo data:

```
mysql --host=127.0.0.1 --port=3307 --user=ari --password=ari_password ari < backend/sql/init.sql
```

### Run the development servers

Start the API server:

```
cd backend
npm run dev
```

Start the Vite development server in a different terminal:

```
cd frontend
npm run dev
```

The React application is available at http://localhost:5173 and proxies API requests to the
Express back end running at http://localhost:3001.

## Building for production

To create optimized builds, run:

```
cd frontend
npm run build
```

```
cd backend
npm run build
npm start
```

The production front end output is located in `frontend/dist`. You can serve it with any
static file host or hook it up behind your Node.js server.

## Testing

The front end includes a small Vitest suite. Run it with:

```
cd frontend
npm run test
```

## License

MIT
