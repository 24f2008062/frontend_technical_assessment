import { createNodeComponent } from './BaseNode';
import { createNodeConfig } from './nodeConfigs';

const LLMNode = createNodeComponent(
  createNodeConfig('llm')
);

export { LLMNode };