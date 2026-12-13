import { Link } from 'react-router-dom';
import Icon from './Icon';
import NodeChain from './NodeChain';
import { iconFor } from './iconFor';

// A project shown as a workflow node: ports on each side, its tools as a mini chain.
// withImage adds the real n8n screenshot on top.
const NodeCard = ({ project, withImage = false }) => (
  <Link to={`/projects/${project.id}`} className="node-card">
    <span className="port port-in" aria-hidden="true" />
    <span className="port port-out" aria-hidden="true" />
    {withImage && (
      <img
        className="node-card-image"
        src={project.image}
        alt={`${project.title} workflow in the n8n editor`}
        width="1319"
        height="621"
        loading="lazy"
      />
    )}
    <div className="node-card-head">
      <span className="node-icon">
        <Icon name={iconFor(project.category)} />
      </span>
      <h3>{project.title}</h3>
    </div>
    <p>{project.shortDescription}</p>
    <NodeChain tools={project.techStack} />
    <span className="node-card-open">
      Open workflow <Icon name="arrow" size={16} />
    </span>
  </Link>
);

export default NodeCard;
