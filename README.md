# Simple Shop

A small online shop built with Angular. Browse and search products, filter the catalog, and add, edit, or remove products. Product data is served locally by JSON Server.

## Requirements

- Node.js 22.16.0 (see `.nvmrc`)
- npm

## Run locally

```bash
npm install
npm start
```

Open [http://localhost:4200](http://localhost:4200). The app uses the JSON Server API at [http://localhost:3000](http://localhost:3000). Press `Ctrl+C` to stop both servers.

Product data is stored in `db.json`.

## Features

- Browse, search, and filter products by availability or selection
- Add, edit, delete, and select products
- Validate product details, including non-negative stock quantities

## Project structure

- `src/app/presentation/` - pages and UI components
- `src/app/business-logic/` - product operations and filtering
- `src/app/data-access/` - product model and API service
- `db.json` - sample product data for JSON Server

## Useful commands

| Command | Description |
| --- | --- |
| `npm start` | Start the Angular app and JSON Server |
| `npm run build` | Build the app for production |
| `npm test` | Run the test suite |
