import { createNodeComponent } from './BaseNode';
import { createNodeConfig } from './nodeConfigs';

const APINode = createNodeComponent(
  createNodeConfig('api')
);

export { APINode };