# TaxLens front end

Run: `npm install` then `npm run dev`.

Connect your backend: create `.env` with `VITE_API_URL=http://localhost:8000`.
It should accept `POST /audit` (multipart field `file`) and return the shape in `src/api.js`. Enable CORS.

The sample invoice fields are not the official FBR JSON schema. Map them to it in your backend.
