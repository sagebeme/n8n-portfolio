import Icon from './Icon';
import { iconFor } from './iconFor';

// A project's tools drawn as a small chain of connected nodes.
const NodeChain = ({ tools }) => (
  <ol className="node-chain" aria-label="Tools used">
    {tools.map((tool) => (
      <li key={tool}>
        <span className="node-chain-icon">
          <Icon name={iconFor(tool)} size={16} />
        </span>
        <span className="node-chain-label">{tool}</span>
      </li>
    ))}
  </ol>
);

export default NodeChain;
