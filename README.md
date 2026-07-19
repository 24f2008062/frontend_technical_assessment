# VectorShift AI Assessment

A small full-stack application for building and validating node-based pipelines. The frontend is a React + React Flow canvas where you can drag nodes from a palette, connect them, and submit the pipeline. The backend is a FastAPI service that counts nodes and edges and checks whether the graph is a DAG.

## Project Structure

- `frontend/` - React application with the pipeline editor UI
- `backend/` - FastAPI service that validates submitted pipelines

## Requirements

- Node.js 18+ and npm
- Python 3.10+

## Run the Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install fastapi uvicorn
uvicorn main:app --reload --port 8000
```

The backend exposes:

- `GET /` - health check that returns `{"Ping": "Pong"}`
- `POST /pipelines/parse` - accepts `nodes` and `edges`, then returns the node count, edge count, and DAG status

## Run the Frontend

```bash
cd frontend
npm install
npm start
```

The frontend runs on `http://localhost:3000` and proxies API requests to the backend on `http://localhost:8000`.

## What The App Does

- Lets you drag custom input, output, LLM, text, condition, transform, API, merge, and delay nodes onto a canvas
- Supports connecting nodes with React Flow
- Validates basic pipeline rules before submission
- Sends the pipeline to the backend for DAG analysis

## Build

```bash
cd frontend
npm run build
```

## Notes

- Keep the backend running before submitting a pipeline from the frontend.
- The repository-level `.gitignore` excludes generated files, local environments, and installed dependencies.
