# KSTU Portfolio

## Requirements

- Node.js 20
- pnpm 10.8 (the version declared by the project)

## Getting started

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Create a local environment file by copying `.env.example` to `.env.local`.

3. Set `VITE_API_BASE_URL` in `.env.local` to the API origin/base URL used by your environment. Use an HTTPS URL for production deployments.

4. Start the development server:

   ```bash
   pnpm dev
   ```

## API configuration

The Axios client reads `VITE_API_BASE_URL` from the Vite environment. If it is not set, requests use the current origin (useful when the frontend and API are served behind the same origin/reverse proxy).

Vite embeds `VITE_*` variables into the client bundle at build time. Configure the variable in the environment before running `pnpm build`, and rebuild after changing it. Do not put passwords, private keys, or other secrets in `VITE_*` variables.

The API endpoint paths remain defined in `src/api/endpoints.ts`; configure the base URL to match the API deployment's routing.
