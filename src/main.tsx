import { h, render } from 'preact';
import CategoryExperienceDiagram from './components/CategoryExperienceDiagram';
import { demoData } from './demo/demoData';

const App = () => (
  <div>
    <CategoryExperienceDiagram data={demoData} />
  </div>
);

render(<App />, document.getElementById('app')!);
