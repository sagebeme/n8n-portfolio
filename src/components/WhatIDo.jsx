import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import SectionNode from './SectionNode';

// Each service is one branch of a switch, pointing at the real workflows that show it (by project id).
const services = [
  {
    title: 'AI agents',
    text: 'Agents that read, sort and reply to email, answer questions from your own documents, or search the web and write up what they find.',
    examples: ['email-agent', 'chatbot-rag-voice', 'web-research-agent'],
  },
  {
    title: 'Lead generation',
    text: 'Workflows that collect business and contact details from Google Search, Google Maps and LinkedIn into one list you can work from.',
    examples: ['lead-generation-agent', 'google-map-business-scraper', 'linkedin-profile-scraper'],
  },
  {
    title: 'Connecting your apps',
    text: 'n8n workflows that pass data between the tools you already use, triggered by a form, a schedule or a webhook.',
    examples: ['n8n-lead-generation', 'social-media-automation'],
  },
];

const projectById = (id) => projects.find((project) => project.id === id);

const WhatIDo = () => {
  return (
    <section id="what-i-do" className="flow-step">
      <SectionNode icon="split" title="What do you need?" note="Three kinds of work for startups and small businesses. Pick a branch." />
      <ol className="branches">
        {services.map((service, idx) => (
          <li key={service.title} className="branch">
            <span className="branch-key">{idx}</span>
            <div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <p className="branch-examples">
                {service.examples.map((id) => (
                  <Link key={id} to={`/projects/${id}`}>{projectById(id).title}</Link>
                ))}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default WhatIDo;
