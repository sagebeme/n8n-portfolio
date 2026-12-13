import { projects } from '../data/projects';
import NodeCard from './NodeCard';
import SectionNode from './SectionNode';

const featured = projects.filter((project) => project.featured);

const FeaturedProjects = () => {
  return (
    <section className="flow-step">
      <SectionNode icon="workflow" title="Workflows I've built" note={`${featured.length} of ${projects.length}, each one opens to the real n8n canvas`} />
      <div className="node-grid">
        {featured.map((project) => (
          <NodeCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedProjects;
