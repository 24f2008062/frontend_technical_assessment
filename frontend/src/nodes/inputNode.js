import { createNodeComponent } from './BaseNode';
import { createNodeConfig } from './nodeConfigs';

const InputNode = createNodeComponent(
  createNodeConfig('customInput')
);

export { InputNode };