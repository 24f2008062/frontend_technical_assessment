import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import './App.css';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header-brand">
          <span className="app-header-logo">◈</span>
          <h1 className="app-header-title">VectorShift Pipeline</h1>
        </div>
      </header>

      <main className="app-main">
        <aside className="app-toolbar" aria-label="Node palette">
          <PipelineToolbar />
        </aside>

        <section className="app-canvas" aria-label="Pipeline canvas">
          <PipelineUI />
        </section>
      </main>

      <footer className="app-footer">
        <SubmitButton />
      </footer>
    </div>
  );
}

export default App;