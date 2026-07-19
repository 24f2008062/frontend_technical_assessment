import { createNodeComponent } from './BaseNode';
import { createNodeConfig } from './nodeConfigs';

const DelayNode = createNodeComponent(
  createNodeConfig('delay')
);

export { DelayNode };