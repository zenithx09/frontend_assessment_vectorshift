# VectorShift Frontend Technical Assessment - Codebase Documentation

> A comprehensive guide to the React Flow-based pipeline builder application with Python backend for DAG validation.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Backend (Python/FastAPI)](#backend-pythonfastapi)
5. [Frontend Architecture](#frontend-architecture)
6. [State Management (Zustand)](#state-management-zustand)
7. [Node System & Abstraction](#node-system--abstraction)
8. [Key Components](#key-components)
9. [Styling System](#styling-system)
10. [Data Flow](#data-flow)
11. [Common Interview Questions](#common-interview-questions)

---

## Project Overview

This is a **visual pipeline builder** application where users can:
- Drag and drop different types of nodes onto a canvas
- Connect nodes with edges to create data pipelines
- Submit the pipeline to a backend that validates if it's a valid DAG (Directed Acyclic Graph)
- View the analysis results (node count, edge count, DAG status)

---

## Tech Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.2.0 | UI Framework |
| React Flow | 11.8.3 | Node-based graph editor |
| Zustand | 5.0.9 | State management |
| CSS | Vanilla | Styling (dark theme) |

### Backend
| Technology | Purpose |
|------------|---------|
| FastAPI | Python web framework |
| Pydantic | Data validation |
| CORS Middleware | Cross-origin requests from frontend |

---

## Project Structure

```
frontend_technical_assessment_clone/
├── backend/
│   └── main.py                    # FastAPI server with DAG validation
│
├── frontend/
│   ├── package.json               # Dependencies & scripts
│   ├── public/                    # Static assets
│   └── src/
│       ├── index.jsx              # React entry point
│       ├── App.jsx                # Main app component
│       │
│       ├── store/
│       │   └── index.js           # Zustand store (nodes, edges, actions)
│       │
│       ├── styles/
│       │   └── global.css         # CSS variables & design tokens
│       │
│       └── components/
│           ├── Canvas/
│           │   ├── index.jsx      # React Flow canvas wrapper
│           │   └── Canvas.css
│           │
│           ├── Toolbar/
│           │   ├── index.jsx      # Node palette sidebar
│           │   ├── DraggableNode.jsx
│           │   └── Toolbar.css
│           │
│           ├── Submit/
│           │   ├── index.jsx      # Submit button & result modal
│           │   └── Submit.css
│           │
│           └── nodes/
│               ├── index.js       # Node type exports & registration
│               ├── nodes.css      # Node styling
│               ├── TextNode.jsx   # Custom Text node (dynamic handles)
│               ├── inputNode.jsx  # Legacy input node
│               ├── outputNode.jsx # Legacy output node
│               ├── llmNode.jsx    # Legacy LLM node
│               │
│               ├── configs/
│               │   └── nodeConfigs.js  # All node configurations
│               │
│               └── base/
│                   ├── index.js
│                   ├── BaseNode.jsx    # Node abstraction component
│                   ├── NodeField.jsx   # Field renderer
│                   └── fields/
│                       ├── TextField.jsx
│                       ├── TextAreaField.jsx
│                       ├── SelectField.jsx
│                       └── SliderField.jsx
```

---

## Backend (Python/FastAPI)

**File:** `backend/main.py`

### Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/` | Health check - returns `{"Ping": "Pong"}` |
| POST | `/pipelines/parse` | Analyzes pipeline and validates DAG |

### Request/Response Models

```python
# Request body for /pipelines/parse
class PipelineRequest:
    nodes: List[Node]    # List of nodes with id, type, position, data
    edges: List[Edge]    # List of edges with source, target, handles

# Response
{
    "num_nodes": int,    # Total number of nodes
    "num_edges": int,    # Total number of edges
    "is_dag": bool       # True if graph is a valid DAG (no cycles)
}
```

### DAG Validation Algorithm

Uses **Kahn's Algorithm** (topological sort) to detect cycles:

1. Build adjacency list and calculate in-degree for each node
2. Start with nodes that have no incoming edges (in-degree = 0)
3. Process each node, reducing in-degree of neighbors
4. If all nodes are processed → valid DAG
5. If some nodes remain → contains cycles

```python
def is_dag(nodes, edges):
    # Build in-degree count
    # Use queue-based topological sort
    # Return True if processed_count == len(nodes)
```

### CORS Configuration

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

## Frontend Architecture

### Entry Point Flow

```
index.jsx → App.jsx → [PipelineToolbar, PipelineUI, SubmitButton]
```

### App.jsx

```jsx
function App() {
    return (
        <div className="app-container">
            <div className="main-content">
                <PipelineToolbar />  {/* Left sidebar with draggable nodes */}
                <PipelineUI />        {/* Main canvas area */}
            </div>
            <SubmitButton />         {/* Bottom submit button */}
        </div>
    );
}
```

---

## State Management (Zustand)

**File:** `store/index.js`

The entire application state is managed by a single Zustand store.

### State Shape

```javascript
{
    nodes: [],           // Array of React Flow node objects
    edges: [],           // Array of React Flow edge objects
    nodeIDs: {}          // Counter for generating unique node IDs per type
}
```

### Actions

| Action | Description |
|--------|-------------|
| `getNodeID(type)` | Generates unique ID like `"text-1"`, `"llm-2"` |
| `addNode(node)` | Adds a new node to the canvas |
| `onNodesChange(changes)` | Handles node drag, select, delete via React Flow |
| `onEdgesChange(changes)` | Handles edge updates via React Flow |
| `onConnect(connection)` | Creates new edge when user connects two handles |
| `updateNodeField(nodeId, fieldName, value)` | Updates a specific field in a node's data |

### Edge Configuration

New edges are created with:
```javascript
{
    type: 'smoothstep',
    animated: true,
    markerEnd: { type: MarkerType.Arrow, height: '20px', width: '20px' }
}
```

### Usage in Components

```javascript
import { usePipelineStore } from '../../store';
import { useShallow } from 'zustand/react/shallow';

const selector = (state) => ({
    nodes: state.nodes,
    edges: state.edges,
});

const { nodes, edges } = usePipelineStore(useShallow(selector));
```

---

## Node System & Abstraction

### Node Configuration System

**File:** `nodes/configs/nodeConfigs.js`

All nodes are defined declaratively with a configuration object:

```javascript
{
    type: 'customInput',         // Unique node type identifier
    title: 'Input',              // Display title
    icon: '📥',                  // Emoji icon
    accentColor: '#6366f1',      // Node accent color
    defaultWidth: 280,           // Node width
    description: null,           // Optional description
    
    fields: [                    // Input fields
        {
            name: 'inputName',
            type: 'text',        // text | select | textarea | slider
            label: 'Name',
            defaultValue: '',
            placeholder: 'input_name',
        },
    ],
    
    handles: [                   // Connection points
        {
            type: 'source',      // source | target
            position: 'right',   // left | right | top | bottom
            id: 'value',         // Unique handle ID
            label: 'Output',     // Optional label
        },
    ],
}
```

### Available Node Types

| Type | Icon | Purpose | Handles |
|------|------|---------|---------|
| `customInput` | 📥 | Data input source | 1 source (right) |
| `customOutput` | 📤 | Data output destination | 1 target (left) |
| `llm` | 🤖 | LLM processor | 2 targets, 1 source |
| `text` | 📝 | Text with variables | Dynamic targets, 1 source |
| `filter` | 🔍 | Filter/transform data | 1 target, 1 source |
| `api` | 🌐 | HTTP API requests | 2 targets, 1 source |
| `image` | 🖼️ | Image processing | 1 target, 1 source |
| `math` | 🔢 | Math operations | 2 targets, 1 source |
| `splitter` | ✂️ | Split text into chunks | 1 target, 1 source |

### Node Groups (for Toolbar)

```javascript
{
    'Data I/O': ['customInput', 'customOutput'],
    'Processing': ['llm', 'text', 'filter'],
    'Integration': ['api', 'image'],
    'Utilities': ['math', 'splitter'],
}
```

### BaseNode Component

**File:** `nodes/base/BaseNode.jsx`

A reusable node wrapper that renders any node based on its configuration:

```jsx
<BaseNode id={nodeId} data={nodeData} config={nodeConfig} />
```

**Features:**
- Renders header with icon and title
- Renders all configured fields dynamically
- Renders handles with automatic positioning for multiple handles on same side
- Applies accent color theming via CSS variables

### Factory Function

```javascript
export const createNodeFromConfig = (config) => {
    const NodeComponent = (props) => <BaseNode {...props} config={config} />;
    NodeComponent.displayName = `${config.type}Node`;
    return NodeComponent;
};
```

This function creates React components from config objects, enabling the node abstraction pattern.

### Node Registration

```javascript
// In nodes/index.js
export const nodeTypes = {};
Object.entries(nodeConfigs).forEach(([type, config]) => {
    if (type !== 'text') {
        nodeTypes[type] = createNodeFromConfig(config);
    }
});
nodeTypes.text = TextNode;  // Custom implementation for Text node
```

---

## TextNode - Special Implementation

**File:** `nodes/TextNode.jsx`

The Text node has a custom implementation (not using BaseNode) because it requires:

### 1. Dynamic Variable Handles

Parses text for `{{variable}}` patterns and creates input handles dynamically:

```javascript
const variables = useMemo(() => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    // Extract unique variable names from text
}, [text]);
```

**Example:**
- Text: `"Hello {{name}}, your age is {{age}}"`
- Creates 2 target handles: `name` and `age`

### 2. Auto-Resizing

The textarea and node width resize based on content:

```javascript
useEffect(() => {
    // Calculate height from scrollHeight
    // Calculate width from longest line (8px per char, min 240, max 500)
    setDimensions({ width, height });
}, [text]);
```

### 3. Variable Badges

Displays extracted variables as badges below the textarea for visual feedback.

---

## Key Components

### PipelineUI (Canvas)

**File:** `components/Canvas/index.jsx`

The main canvas area using React Flow:

```jsx
<ReactFlow
    nodes={nodes}
    edges={edges}
    onNodesChange={onNodesChange}
    onEdgesChange={onEdgesChange}
    onConnect={onConnect}
    onDrop={onDrop}
    onDragOver={onDragOver}
    nodeTypes={nodeTypes}
    snapGrid={[20, 20]}
    connectionLineType='smoothstep'
    fitView
>
    <Background variant="dots" />
    <Controls />
    <MiniMap nodeColor={getColorByType} />
</ReactFlow>
```

**Key Features:**
- Handles drag-and-drop from toolbar
- Snaps nodes to 20px grid
- Shows minimap with color-coded nodes
- Smooth step connections

### Drag and Drop Flow

1. **Toolbar** → User drags a `DraggableNode`
2. `onDragStart` → Sets `application/reactflow` data transfer with node type
3. **Canvas** → User drops on canvas
4. `onDrop` → Extracts type, calculates position, generates ID, creates node
5. `addNode` → Updates Zustand store
6. React Flow re-renders with new node

### SubmitButton

**File:** `components/Submit/index.jsx`

Handles pipeline submission and displays results:

1. Extracts `nodes` and `edges` from store
2. POSTs to `http://localhost:8000/pipelines/parse`
3. Shows modal with results:
   - Number of nodes
   - Number of edges
   - DAG status (valid/contains cycles)

---

## Styling System

### Design Tokens

**File:** `styles/global.css`

```css
:root {
    /* Background Colors (Dark Theme) */
    --bg-dark: #0f172a;
    --bg-medium: #1e293b;
    --bg-surface: #334155;
    --bg-elevated: #475569;

    /* Text Colors */
    --text-primary: #f8fafc;
    --text-secondary: #94a3b8;
    --text-muted: #64748b;

    /* Accent Colors (per node type) */
    --accent-indigo: #6366f1;
    --accent-emerald: #10b981;
    --accent-violet: #8b5cf6;
    --accent-amber: #f59e0b;
    /* ... more colors */

    /* Transitions */
    --transition-fast: 150ms ease;
    --transition-normal: 200ms ease;
}
```

### Node Styling

Each node applies its accent color via CSS custom property:

```jsx
<div
    className="base-node"
    style={{
        '--accent-color': config.accentColor,
        '--accent-color-light': `${config.accentColor}33`,
    }}
>
```

### Key CSS Files

| File | Purpose |
|------|---------|
| `global.css` | Design tokens, resets, app layout |
| `Canvas.css` | Canvas container, React Flow overrides |
| `Toolbar.css` | Sidebar, draggable nodes, groups |
| `Submit.css` | Button, modal overlay, result display |
| `nodes.css` | Node styling, handles, fields |

---

## Data Flow

### Complete User Flow

```
┌─────────────────────────────────────────────────────────────────┐
│  1. User drags node from Toolbar                                │
│     └─> DraggableNode.onDragStart sets dataTransfer            │
├─────────────────────────────────────────────────────────────────┤
│  2. User drops on Canvas                                        │
│     └─> PipelineUI.onDrop extracts type, creates node object   │
├─────────────────────────────────────────────────────────────────┤
│  3. Zustand store updates                                       │
│     └─> addNode() adds to nodes array                          │
├─────────────────────────────────────────────────────────────────┤
│  4. React Flow re-renders with new node                         │
│     └─> nodeTypes[type] component renders on canvas            │
├─────────────────────────────────────────────────────────────────┤
│  5. User connects nodes                                         │
│     └─> onConnect() creates edge with smoothstep + arrow       │
├─────────────────────────────────────────────────────────────────┤
│  6. User clicks "Run Pipeline"                                  │
│     └─> SubmitButton.handleSubmit() POSTs to backend           │
├─────────────────────────────────────────────────────────────────┤
│  7. Backend validates DAG                                       │
│     └─> is_dag() uses Kahn's algorithm for cycle detection     │
├─────────────────────────────────────────────────────────────────┤
│  8. Frontend displays results in modal                          │
│     └─> Shows nodes, edges, DAG status                         │
└─────────────────────────────────────────────────────────────────┘
```

---

## Common Interview Questions

### Q1: What is the node abstraction pattern?

**Answer:** Instead of creating separate React components for each node type (InputNode, OutputNode, etc.), we define nodes declaratively in a configuration file. The `createNodeFromConfig` factory function takes a config object and returns a React component that renders `<BaseNode>` with that config. This:
- Reduces code duplication
- Makes adding new nodes trivial (just add config)
- Centralizes node logic in one place

### Q2: How does the Text node detect variables?

**Answer:** Uses regex `/\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g` to find patterns like `{{variable}}`. The regex validates that variable names follow JavaScript identifier rules (start with letter/underscore/$, followed by alphanumeric/underscore/$). Extracted variables are stored in state and rendered as dynamic handle inputs.

### Q3: How does drag-and-drop work?

**Answer:** 
1. `DraggableNode` sets `draggable` attribute and `onDragStart` handler
2. On drag start, stores `{nodeType: "text"}` in dataTransfer
3. `PipelineUI` has `onDragOver` (prevents default) and `onDrop` handlers
4. On drop, extracts type from dataTransfer, projects screen coordinates to canvas position using `reactFlowInstance.project()`, generates unique ID, and calls `addNode`

### Q4: What is Kahn's Algorithm?

**Answer:** A topological sorting algorithm used to detect cycles:
1. Calculate in-degree (incoming edges) for each node
2. Add all nodes with in-degree 0 to a queue
3. Process queue: for each node, reduce in-degree of neighbors
4. If neighbor's in-degree becomes 0, add to queue
5. If all nodes processed → DAG (no cycles). If some remain → cycles exist

### Q5: Why use Zustand instead of Redux?

**Answer:** Zustand is simpler and has less boilerplate:
- No actions, reducers, or dispatchers
- Direct state mutations in actions
- No provider needed
- Smaller bundle size
- Works well with React Flow's update patterns

### Q6: How are handles positioned when multiple handles exist on the same side?

**Answer:** In `BaseNode`, handles are grouped by position. For each side, the spacing is calculated as `100 / (total + 1)` and each handle is positioned at `spacing * (index + 1)` percent. This evenly distributes handles vertically or horizontally.

### Q7: What are the field types supported?

**Answer:**
- `text` - Single line text input
- `textarea` - Multi-line text input
- `select` - Dropdown with options
- `slider` - Range slider with min/max/step

### Q8: How does the modal work in SubmitButton?

**Answer:** Uses conditional rendering with state:
1. `result` state is initially null (modal hidden)
2. On submit, `result` is set to `{success: true, data: {...}}` or `{success: false, error: ...}`
3. When `result` is truthy, modal overlay renders with success or error content
4. Clicking overlay or button calls `closeModal()` which sets `result` to null

### Q9: What happens if the backend is not running?

**Answer:** The `fetch` call throws an error, which is caught in the try-catch. The modal displays an error message: "Make sure the backend server is running on http://localhost:8000".

### Q10: How to add a new node type?

**Answer:**
1. Add configuration to `nodeConfigs.js`
2. Add the type to appropriate group in `nodeGroups`
3. That's it! The node will automatically appear in the toolbar and be renderable on the canvas.

If custom behavior is needed (like TextNode), create a custom component and register it separately in `nodes/index.js`.

---

## Running the Application

### Backend
```bash
cd backend
source venv/bin/activate
uvicorn main:app --reload
# Runs on http://localhost:8000
```

### Frontend
```bash
cd frontend
npm install
npm run start
# Runs on http://localhost:3000
```

---

*Documentation generated on January 11, 2026*
