import { createNodeComponent } from './BaseNode';
import { createNodeConfig } from './nodeConfigs';

const ConditionNode = createNodeComponent(
  createNodeConfig('condition')
);

export { ConditionNode };