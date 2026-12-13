import { projects } from '../data/projects';
import NodeCard from '../components/NodeCard';
import SEO from '../components/SEO';
import StructuredData from '../components/StructuredData';

// Category names in the order they first appear in the data.
const categories = [...new Set(projects.map((project) => project.category))];

const Projects = () => {
  return (
    <>
      <SEO
        title="AI Agent Projects - sagebeme Portfolio | Workflow Automation & AI Agents"
        description="Explore AI Agent and workflow automation projects. Intelligent agents that autonomously handle business processes, make decisions, and optimize workflows using n8n, OpenAI, and advanced automation."
        keywords="AI agent projects, workflow automation, AI agents, n8n automation, OpenAI integration, intelligent automation, autonomous agents, workflow optimization"
        url="/projects"
      />
      <StructuredData />
      <main className="projects-page">
      <div className="container">
        <div className="page-header">
          <h1>All workflows</h1>
          <p className="page-intro">
            Every workflow here was built in n8n. Open one to see the real canvas and what it does.
          </p>
        </div>
        {categories.map((category) => (
          <section key={category} className="project-group">
            <h2>{category}</h2>
            <div className="node-grid">
              {projects
                .filter((project) => project.category === category)
                .map((project) => (
                  <NodeCard key={project.id} project={project} withImage />
                ))}
            </div>
          </section>
        ))}
      </div>
    </main>
    </>
  );
};

export default Projects;


