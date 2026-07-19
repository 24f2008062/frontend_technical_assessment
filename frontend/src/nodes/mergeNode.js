import { createNodeComponent } from './BaseNode';
import { createNodeConfig } from './nodeConfigs';

const MergeNode = createNodeComponent(
  createNodeConfig('merge')
);

export { MergeNode };