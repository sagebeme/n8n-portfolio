import Icon from './Icon';

// The heading of a home-page section, drawn as a node on the page's wire.
const SectionNode = ({ icon, title, note }) => (
  <header className="section-node">
    <span className="node-icon">
      <Icon name={icon} />
    </span>
    <div>
      <h2>{title}</h2>
      {note && <p>{note}</p>}
    </div>
  </header>
);

export default SectionNode;
