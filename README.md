# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## Deployment (Submission Requirement)

This application is deployed and publicly accessible at:

- Live URL: `https://YOUR-VERCEL-URL.vercel.app`

Replace the URL above with your real deployment link before submission.

## Evaluator Quick Test

The deployed version supports the required features:

- Document upload (`.pdf`, `.txt`, `.md`)
- Running the research tool (earnings call analysis)

Suggested evaluator flow:

1. Open the public URL.
2. Upload a transcript file (or paste transcript text).
3. Click **Analyze Transcript**.
4. Confirm analysis output appears in the dashboard sections.

## Environment Variables (Production)

Set this variable in your hosting provider (Vercel/Netlify/Render):

- `GEMINI_API_KEY` = your Google AI Studio API key

Notes:

- The key is required for the Genkit Google AI plugin in server-side execution.
- Keep the key only in host environment settings (do not hardcode in source files).

## Reliability and Usability Notes

- The app is designed to prioritize successful document ingestion and stable analysis runs.
- UI provides ingest/loading states and error feedback for failed processing.
- Core assignment path (upload + run tool) is available end-to-end in the deployed app.

## Free Hosting Limitations (Disclosed)

- Cold starts on free tiers may add startup latency (typically a few seconds).
- Large/scanned PDFs can take longer due to client-side OCR processing.
- File upload guard currently limits files to 30MB.
- For evaluation, use 1-2 moderate-size documents/queries for best reliability.

## Local Run

```bash
npm install
npm run dev
```

Then open `http://localhost:9002`.
