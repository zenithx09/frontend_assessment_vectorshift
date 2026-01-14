# Frontend - Pipeline Builder UI

A React-based visual pipeline builder using React Flow.

## Prerequisites

- Node.js (v16 or higher)
- npm (v8 or higher)

## Installation

```bash
cd frontend
npm install
```

## Running the Application

```bash
npm run start
```

The app will be available at **http://localhost:3000**

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Run development server |
| `npm run build` | Create production build |
| `npm test` | Run tests |

## Tech Stack

- React 18
- React Flow 11.8 (node-based graph editor)
- Zustand 5 (state management)

## Features

- Drag-and-drop node creation
- 9 node types (Input, Output, LLM, Text, Filter, API, Image, Math, Splitter)
- Dynamic variable handles in Text node
- Pipeline validation via backend API

## Note

Make sure the backend server is running on `http://localhost:8000` before submitting pipelines.
