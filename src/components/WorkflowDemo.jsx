import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

// A playable copy of the AI Email Agent: sample emails come in, the agent sorts each into a label.
const labels = [
  { id: 'high', name: 'High priority' },
  { id: 'billing', name: 'Finance / Billing' },
  { id: 'support', name: 'Customer support' },
  { id: 'promo', name: 'Promotion' },
];

const sampleEmails = [
  { subject: "Site is down, customers can't pay", label: 'high' },
  { subject: 'Invoice #2041 is 10 days overdue', label: 'billing' },
  { subject: 'How do I reset my password?', label: 'support' },
  { subject: 'This weekend only: 50% off', label: 'promo' },
  { subject: 'Contract needs signing today', label: 'high' },
];

const STEP_MS = 1100; // one email: arrives, agent reads it, it lands in a label
const emptyCounts = () => Object.fromEntries(labels.map((l) => [l.id, 0]));

const WorkflowDemo = () => {
  const [run, setRun] = useState(0); // bump to start a new run
  const [index, setIndex] = useState(-1); // email being handled, -1 = none
  const [stage, setStage] = useState('idle'); // idle | in | thinking | routed | done
  const [counts, setCounts] = useState(emptyCounts);
  const rootRef = useRef(null);

  // Start the first run once the demo is on screen.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setRun(1);
        observer.disconnect();
      }
    }, { threshold: 0.4 });
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (run === 0) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const step = reduced ? 300 : STEP_MS;
    const timers = [];
    const at = (ms, fn) => timers.push(setTimeout(fn, ms));

    at(0, () => setCounts(emptyCounts()));
    sampleEmails.forEach((email, i) => {
      const start = 150 + i * step;
      at(start, () => { setIndex(i); setStage('in'); });
      at(start + step * 0.35, () => setStage('thinking'));
      at(start + step * 0.7, () => {
        setStage('routed');
        setCounts((c) => ({ ...c, [email.label]: c[email.label] + 1 }));
      });
    });
    at(150 + sampleEmails.length * step, () => { setIndex(-1); setStage('done'); });
    return () => timers.forEach(clearTimeout);
  }, [run]);

  const email = sampleEmails[index];
  const running = stage !== 'idle' && stage !== 'done';
  const total = Object.values(counts).reduce((a, b) => a + b, 0);

  return (
    <div className="demo" ref={rootRef}>
      <div className="demo-bar">
        <span>AI Email Agent</span>
        <span className="demo-tag">Demo with sample emails</span>
      </div>
      <div className="demo-flow">
        <div className={`flow-node ${stage === 'in' ? 'is-busy' : ''}`}>
          <span className="node-icon"><Icon name="mail" /></span>
          <div>
            <strong>New email</strong>
            <small>{email ? email.subject : 'Gmail trigger'}</small>
          </div>
        </div>
        <span className={`wire ${stage === 'in' ? 'is-live' : ''}`} aria-hidden="true" />
        <div className={`flow-node flow-node-agent ${stage === 'thinking' ? 'is-busy' : ''}`}>
          <span className="node-icon"><Icon name="bot" /></span>
          <div>
            <strong>AI agent</strong>
            <small>
              {stage === 'thinking' ? 'Reading…' : stage === 'routed' ? 'Sorted' : 'OpenAI'}
            </small>
          </div>
        </div>
        <span className={`wire ${stage === 'routed' ? 'is-live' : ''}`} aria-hidden="true" />
        <ul className="flow-outputs">
          {labels.map((label) => {
            const hit = stage === 'routed' && email?.label === label.id;
            return (
              <li key={label.id} className={hit ? 'is-hit' : ''}>
                <span>{label.name}</span>
                <span className="count">{counts[label.id]}</span>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="demo-foot">
        <button type="button" className="btn btn-run" onClick={() => setRun((r) => r + 1)} disabled={running}>
          <Icon name="arrow" size={16} /> {running ? 'Running…' : 'Run workflow'}
        </button>
        <p aria-live="polite">
          {stage === 'done' && `Done: ${total} emails sorted, no one opened the inbox.`}
          {running && `Email ${index + 1} of ${sampleEmails.length}`}
          {stage === 'idle' && 'Press run to watch it work.'}
        </p>
      </div>
    </div>
  );
};

export default WorkflowDemo;
