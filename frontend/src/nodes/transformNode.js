import { createNodeComponent } from './BaseNode';
import { createNodeConfig } from './nodeConfigs';

const TransformNode = createNodeComponent(
  createNodeConfig('transform')
);

export { TransformNode };