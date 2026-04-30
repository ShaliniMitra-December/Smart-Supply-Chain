# Smart Supply Chain

A lightweight shipment tracking app with a cargo-themed Next.js UI and a simple Express backend API.

## What it does

- Track shipment records with title, description, route, and status
- Create, read, update, and delete shipments
- Dashboard view with shipment counts and status cards
- Cargo-style UI for shipment management

## Project structure

- `client/` — Next.js frontend using the Pages Router
- `server/` — Express backend API with CORS enabled

## Tech stack

- Frontend: Next.js, React, Tailwind CSS, Axios
- Backend: Node.js, Express, CORS

## Setup

1. Install dependencies for both folders:

```powershell
cd "c:\vscode\Projects\Smart supply chain\server"
npm install

cd "c:\vscode\Projects\Smart supply chain\client"
npm install
```

2. Start the backend server:

```powershell
cd "c:\vscode\Projects\Smart supply chain\server"
npm run dev
```

3. Start the frontend app:

```powershell
cd "c:\vscode\Projects\Smart supply chain\client"
npm run dev
```

4. Open the app in your browser:

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5000/shipments`

## Notes

- The client app fetches data from `http://localhost:5000/shipments`
- If port `3000` is already in use, Next.js may start on the next free port
- Use the server terminal to keep the backend running while the client is active

## Folder details

### `client/`
- `pages/index.js` — shipment dashboard and list
- `pages/create.js` — add a new shipment
- `pages/edit/[id].js` — edit shipment details
- `pages/_app.js` — global CSS import for pages router
- `app/globals.css` — Tailwind and theme styles

### `server/`
- `server.js` — Express routes for shipment CRUD
- `package.json` — backend dependencies and scripts

## Improvements

Future enhancements can include:

- persistent database storage
- authentication
- search and filter by route/status
- shipment timeline and notifications
