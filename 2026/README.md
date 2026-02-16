# Valentine 2026 💖

A Jujutsu Kaisen-inspired Valentine's Day web app with a "Domain Expansion" interaction.

## Features

- Clean minimalist UI that transforms into a dramatic "infinite void" theme
- Interactive "No" button that triggers a domain expansion effect
- Animated floating words and glitch effects
- Success reveal with a date night ticket

## Tech Stack

- React + Vite
- Tailwind CSS + Framer Motion
- Deployed via Docker to Google Cloud Run

## Development

```bash
cd valentine-app
npm install
npm run dev
```

## Deployment

```bash
cd valentine-app
docker build -t valentine-app .
docker run -p 8080:8080 valentine-app
```

Or deploy to Google Cloud Run:

```bash
gcloud run deploy valentine-app --source ./valentine-app --region us-east1 --allow-unauthenticated
```
