# TaxLens front end

`npm install`, then `npm run dev`.

Set `VITE_API_URL` to use your backend: `POST /audit` (multipart `file`) returns overall_status, kpis, pipeline_stages, findings, corrected_fbr_json (see src/data/mockAuditData.js for field names); `POST /rules/ask` `{question}` returns `{rules:[{citation,value}]}`. Enable CORS.
