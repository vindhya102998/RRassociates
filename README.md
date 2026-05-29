# RRassociates

A Node.js website and backend scaffold for RRassociates.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start the website:

```bash
npm start
```

3. Start in development mode:

```bash
npm run dev
```

4. Open the website in a browser:

```text
http://localhost:3000
```

## Pages

- `/` - Home page
- `/services.html` - Services overview
- `/clients.html` - Clients and experience
- `/contact.html` - Contact and consultation details

## API Endpoints

- `GET /health` - status check
- `POST /echo` - echo request JSON payload

## Notes

The website is served from the `public` folder and the Express server listens on `3000` by default.
