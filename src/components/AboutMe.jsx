// About me, drawn as one of the sticky notes people leave on an n8n canvas.
const AboutMe = () => {
  return (
    <section id="about" className="flow-step">
      <div className="sticky-note">
        <h2>About me</h2>
        <p className="about-location">Based in East Africa</p>
        <p className="about-description">
          I'm an AI Agent expert specializing in building intelligent automation workflows and AI-powered agents 
          that transform business operations. I help startups and SMBs create autonomous systems using n8n, OpenAI, 
          and advanced workflow automation tools. My AI agents handle complex tasks, make intelligent decisions, 
          and integrate seamlessly across platforms to save time, reduce errors, and scale businesses efficiently.
        </p>
        <h3>Tools I work with</h3>
        <p className="skills-list">AI Agents, Workflow Automation, n8n, OpenAI Integration, AI-Powered Workflows, Intelligent Automation, Airtable, API Integration, HubSpot, LinkedIn API, Webhooks, REST APIs</p>
        <p className="cv-line">
          Looking for my software engineering work?{' '}
          <a href="https://sagebeme.github.io/CV" target="_blank" rel="noopener noreferrer">
            See my CV
          </a>
        </p>
      </div>
    </section>
  );
};

export default AboutMe;
