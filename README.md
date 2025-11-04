# DocMorph · Document-to-Data SaaS

DocMorph is a production-ready SaaS template that ingests unstructured documents and emits machine-ready JSON and CSV datasets. It ships with a beautiful Mantine-powered UI, a resilient conversion API, and a Vercel-first deployment story.

## ✨ Features

- Drag & drop uploader with custom dataset naming
- Best-effort parsing for JSON, CSV/TSV, Excel, DOCX, PDF, XML, Markdown, and plain text
- Normalization pipeline that flattens nested structures and auto-detects table schemas
- Dual export: formatted JSON preview and downloadable CSV
- Conversion metrics (rows, columns, parse time) with adjustable sampling limits for huge files
- Fully typed Next.js 14 app router implementation deployable to Vercel in one command

## 🚀 Quick Start

```bash
git clone <repo>
cd <repo>
npm install
npm run dev
```

Visit `http://localhost:3000` and drop in a document to watch the pipeline in action.

## 🧠 Conversion Pipeline

| Input Type | Strategy |
|------------|----------|
| JSON       | Validates and flattens nested arrays/objects |
| CSV / TSV  | Uses `xlsx` to infer headers and emit rows |
| Excel      | Reads the first worksheet and normalizes to records |
| DOCX / PDF | Extracts raw text (Mammoth / pdf-parse) and heuristically maps key-value blocks |
| XML        | Converts XML → JS object → flattened records |
| Text / MD  | Detects delimited tables, falls back to key-value chunking |

All conversions respect the configurable sampling limit to keep responses snappy.

## 📦 Scripts

- `npm run dev` – local development
- `npm run build` – production build
- `npm start` – run the compiled build
- `npm run lint` – Next.js ESLint suite

## 🛠️ Tech Stack

- Next.js 14 (App Router)
- React 18 + TypeScript
- Mantine UI + Tabler Icons
- `mammoth`, `pdf-parse`, `xlsx`, `xml2js`, `csv-stringify`

## 🌐 Deployment

This repo is configured for one-command Vercel deployments:

```bash
npx vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-314bb550
```

Production URL: `https://agentic-314bb550.vercel.app`

## 📄 License

MIT — feel free to build your own SaaS on top of DocMorph.
