# CapSule - URL Shortener

Capsule - A simple and efficient URL shortening service that converts long URLs into short, shareable links.

## Features

- Generate short URLs from long URLs
- Redirect short URLs to original destinations
- Track URL analytics
- Custom short codes support
- Simple REST API

## Installation

```bash
git clone https://github.com/vishalgupta-02/url-shortner.git
cd url-shortner
npm install
```

## Usage

```bash
npm start
```

The service will be available at `http://localhost:3000`

## API Endpoints (AI generated - Check the Code for better clarity)

- `POST /api/shorten` - Create a short URL
- `GET /:shortCode` - Redirect to original URL
- `GET /api/stats/:shortCode` - Get URL statistics

## Example

```bash
curl -X POST http://localhost:3000/api/shorten \
    -H "Content-Type: application/json" \
    -d '{"url":"https://example.com/very/long/url"}'
```

## Technologies

- React + Vite
- Tailwind CSS
- Yup for Vaildation
- ShadCN
- Node.js
- Express
- MongoDB (or your database)

## License

MIT
