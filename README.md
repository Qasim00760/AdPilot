# AdPilot: Facebook Ad Campaign Automation

AdPilot turns a short brief into a Facebook and Instagram ad campaign. The user fills six steps, reviews AI written ad copies, saves the campaign to Meta as a paused draft and activates it only after approval.

I built the frontend UI in this repository. The n8n backend that writes the copies and talks to the Meta Marketing API was built by a teammate.

## Live Demo

https://adpilot-copy-compass.lovable.app/

## Tech Stack

- React 19 and TypeScript
- TanStack Start, TanStack Router and TanStack Query
- Tailwind CSS 4 with shadcn/ui components on Radix UI
- React Hook Form and Zod for the brief form and its validation
- Mock Service Worker for a full mock API during development
- Vitest and Testing Library for tests
- Backend (teammate): n8n webhooks and the Meta Marketing API

## Getting Started

```sh
git clone https://github.com/Qasim00760/codebase-reimagined.git
cd codebase-reimagined
npm install
cp .env.example .env
npm run dev
```

The app opens at the address Vite prints. With `VITE_USE_MOCKS=true` it runs on the mock API, so no backend or Meta account is needed.

Other commands:

```sh
npm test        # run the tests
npm run build   # production build
npm run lint    # lint the code
```

## Environment Variables

| Name | What it does |
| --- | --- |
| `VITE_USE_MOCKS` | `true` uses the built in mock API, `false` calls the n8n backend |
| `VITE_API_BASE_URL` | Base URL of the n8n webhooks |
| `VITE_AUTH_MODE` | `none` for plain requests, `cookie` to send credentials |
| `VITE_REQUEST_TIMEOUT_MS` | Request timeout in milliseconds |
| `VITE_MOCK_ERROR_RATE` | Share of mock requests that fail on purpose, from 0 to 1 |
| `VITE_META_PAGE_NAME` | Facebook Page name shown in the app |
| `VITE_META_PAGE_ID` | Facebook Page ID |
| `VITE_META_AD_ACCOUNT_ID` | Meta ad account ID, starting with `act_` |
| `VITE_META_PAGE_PICTURE_URL` | Page picture, a path in `public/` or an https URL |

Every variable starts with `VITE_`, so its value is visible in the browser. Keep secrets such as the Meta access token in the backend, never here.

## Screenshots

Brief step with the live Facebook preview:

![Ad brief](docs/screenshots/ad-brief.png)

Mobile layout with the preview tab:

![Mobile preview](docs/screenshots/mobile-preview.png)

## How It Works

1. **Brief.** Business, goal, location, audience, budget and schedule, then creative and destination. The preview updates as the user types, in Facebook or Instagram feed style.
2. **Ad copies.** `POST /generate-ad` returns up to three variations (A, B, C). Each headline, primary text and description can be edited, with character limits shown.
3. **Paused draft.** `POST /publish-ad` creates the campaign, ad set and creative in Meta, all paused, so nothing is spent.
4. **Go live.** After the user approves, `POST /activate-campaignb` sets the campaign to active.

All webhook paths are in `src/api/endpoints.ts`.

## Project Structure

```
src/
  api/           API client, endpoints and typed requests
  features/
    ad-studio/   brief form, steps, copies, published and live stages
    ad-preview/  Facebook and Instagram feed previews
    connection/  connected Page and ad account details
  mocks/         mock API handlers and fixtures
  components/    shared and UI components
  routes/        TanStack Start routes
  test/          tests
```
