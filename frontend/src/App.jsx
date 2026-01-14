import { PipelineToolbar } from './components/Toolbar';
import { PipelineUI } from './components/Canvas';
import { SubmitButton } from './components/Submit';

function App() {
  return (
    <div className="app-container">
      <div className="main-content">
        <PipelineToolbar />
        <PipelineUI />
      </div>
      <SubmitButton />
    </div>
  );
}

export default App;
