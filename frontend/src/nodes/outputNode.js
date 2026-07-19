import { createNodeComponent } from './BaseNode';
import { createNodeConfig } from './nodeConfigs';

const OutputNode = createNodeComponent(
  createNodeConfig('customOutput')
);

export { OutputNode };