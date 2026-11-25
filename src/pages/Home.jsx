import HeroSection41 from '@/components/ui/shadcn-studio-hero-section-41';
import WorkflowDemo from '../components/WorkflowDemo';
import SectionNode from '../components/SectionNode';
import { projects } from '../data/projects';
import FeaturedProjects from '../components/FeaturedProjects';
import AboutMe from '../components/AboutMe';
import WhatIDo from '../components/WhatIDo';
import ContactSection from '../components/ContactSection';
import SEO from '../components/SEO';
import StructuredData from '../components/StructuredData';

// Every workflow as a hero slide: its real n8n screenshot and what it does.
const slides = projects.map((project) => ({
  id: project.id,
  img: project.image,
  imgAlt: `${project.title} workflow in the n8n editor`,
  userComment: `${project.title}: ${project.outcomes[0]}`,
}));

const Home = () => {
  return (
    <>
      <SEO
        title="sagebeme - AI Agent Expert & Workflow Automation Specialist"
        description="AI Agent expert specializing in building intelligent automation workflows and AI-powered agents. Expert in n8n, OpenAI, Airtable, and creating autonomous systems that transform business operations. Based in East Africa."
        keywords="AI agent expert, workflow automation, AI agents, n8n, OpenAI, intelligent automation, autonomous agents, workflow optimization, Airtable, East Africa, sagebeme"
        url="/"
        image="https://github.com/sagebeme.png"
      />
      <StructuredData />
      <main className="home-page">
        <HeroSection41
          menudata={slides}
          heading="I automate the busywork."
          description="I'm sagebeme, an automation builder in East Africa. I build n8n workflows and AI agents for startups and small businesses: sorting email, finding leads, researching the web."
          primaryCtaLabel={`See all ${projects.length} workflows`}
          primaryCtaHref="/projects"
          secondaryCtaLabel="Tell me your busywork"
          secondaryCtaHref="/contact"
        />
        <div className="container flow">
          <section className="flow-step">
            <SectionNode icon="mail" title="Give one a run" note="A playable copy of the AI Email Agent, with sample emails." />
            <WorkflowDemo />
          </section>
          <FeaturedProjects />
          <WhatIDo />
          <AboutMe />
          <ContactSection />
        </div>
      </main>
    </>
  );
};

export default Home;


