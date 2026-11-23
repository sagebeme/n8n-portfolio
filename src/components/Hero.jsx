import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import WorkflowDemo from './WorkflowDemo';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1 className="hero-title">I automate the busywork.</h1>
          <p className="hero-lead">
            I'm sagebeme, an automation builder in East Africa. I build n8n workflows and AI agents
            for startups and small businesses: sorting email, finding leads, researching the web.
          </p>
          <p className="hero-hint">This is one of them. Give it a run.</p>
          <div className="hero-actions">
            <Link to="/projects" className="btn btn-ink">
              See all {projects.length} workflows
            </Link>
            <Link to="/contact" className="text-link">
              Tell me your busywork
            </Link>
          </div>
        </div>
        <WorkflowDemo />
      </div>
    </section>
  );
};

export default Hero;
