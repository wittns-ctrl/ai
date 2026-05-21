# Gemini Frontend

This React frontend talks to the existing Nest backend at `POST /gemini/chat`.

## Setup

1. Open a terminal in the `frontend` folder.
2. Run `npm install`.
3. Run `npm run dev`.

## Notes

- The frontend sends requests to `http://localhost:3000/gemini/chat` by default.
- The backend must be running and configured with `API_KEY` for Gemini.
- `src/main.ts` in the backend has been updated to enable CORS for local development.

## Run both

1. Start the backend from the repo root:
   - `npm run start:dev`
2. Start the frontend from `frontend`:
   - `npm run dev`

Then open the Vite server URL shown in the terminal.
