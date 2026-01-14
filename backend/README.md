# Backend - Pipeline Parser API

A FastAPI server that validates pipeline DAG structure.

## Prerequisites

- Python 3.8 or higher
- pip

## Installation

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On macOS/Linux:
source venv/bin/activate
# On Windows:
venv\Scripts\activate

# Install dependencies k
pip install fastapi uvicorn pydantic
```

## Running the Server

```bash
source venv/bin/activate  # Activate venv first
uvicorn main:app --reload
```

The API will be available at **http://localhost:8000**

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check (returns `{"Ping": "Pong"}`) |
| POST | `/pipelines/parse` | Analyze pipeline structure |

## POST /pipelines/parse

**Request Body:**
```json
{
  "nodes": [{"id": "node-1", "type": "text", ...}],
  "edges": [{"source": "node-1", "target": "node-2", ...}]
}
```

**Response:**
```json
{
  "num_nodes": 3,
  "num_edges": 2,
  "is_dag": true
}
```

## Tech Stack

- FastAPI
- Pydantic (data validation)
- Kahn's Algorithm (DAG cycle detection)