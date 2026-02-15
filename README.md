# Watch Stocks

A real-time stock market charting application built with Angular 2 and Express.js. Watch stock prices and track market trends with interactive charts.

## Features

- Real-time stock price updates via WebSockets
- Interactive stock charts with multiple time periods (1 week, 1 month, 3 months, 6 months, 1 year)
- Search for stock tickers
- Share stock watchlists in real-time with other users

## Tech Stack

- **Frontend**: Angular 2, Chart.js, Socket.io Client
- **Backend**: Express.js, Socket.io, Yahoo Finance API
- **Build**: Angular CLI

## Prerequisites

- Node.js (v14 or higher recommended)
- npm or yarn

## Installation

```bash
npm install
```

## Environment Variables

Create a `.env` file in the root directory (optional):

```env
PORT=4444
NODE_ENV=development
```

## Running the Application

### Development Mode

```bash
npm start
```

The application will be available at `http://localhost:4444`

### Production Mode

```bash
npm start production
```

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/finance/:stockCode` | GET | Get historical stock data. Query params: `period` (yr, sm, tm, om, w) |
| `/api/ticker` | GET | Search for stock tickers. Query params: `search` |
| `/api/test` | GET | Health check endpoint |

## WebSocket Events

| Event | Direction | Description |
|-------|-----------|-------------|
| `news` | Server to Client | Receives current stock list |
| `add_to_r_s` | Client to Server | Add stock to watchlist |
| `rm_from_r_s` | Client to Server | Remove stock from watchlist (broadcast) |
| `rm_sliently` | Client to Server | Remove stock silently (no broadcast) |

## Project Structure

```
watch-stocks/
  server.js           # Express server with Socket.io
  server/
    config/           # Configuration files
    controller/       # API controllers
    route/            # API routes
  src/
    app/              # Angular components and services
    assets/           # Static assets
    environments/     # Environment configuration
```

## Running Tests

```bash
npm test        # Unit tests
npm run e2e     # End-to-end tests
npm run lint    # Linting
```

## License

MIT
