// Small line icons drawn for the workflow "nodes". Each is a 24x24 path list.
const paths = {
  workflow: ['M4 5h5v5H4z', 'M15 14h5v5h-5z', 'M9 7.5h3a2 2 0 0 1 2 2v5a2 2 0 0 0 2 2'],
  mail: ['M3 6h18v12H3z', 'M3 7l9 6 9-6'],
  bot: ['M5 9h14v10H5z', 'M12 5v4', 'M9 14h.01', 'M15 14h.01', 'M2 13v3', 'M22 13v3'],
  sparkle: ['M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z'],
  send: ['M21 3L10 14', 'M21 3l-7 18-4-7-7-4z'],
  search: ['M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z', 'M20 20l-4-4'],
  pin: ['M12 21s-6-6-6-11a6 6 0 0 1 12 0c0 5-6 11-6 11z', 'M12 8v4'],
  person: ['M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', 'M4 21a8 8 0 0 1 16 0'],
  globe: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', 'M3 12h18', 'M12 3c3 3 3 15 0 18', 'M12 3c-3 3-3 15 0 18'],
  mic: ['M9 4h6v9H9z', 'M5 11a7 7 0 0 0 14 0', 'M12 18v3'],
  book: ['M4 5h7v15H4z', 'M13 5h7v15h-7z'],
  form: ['M5 3h14v18H5z', 'M8 8h8', 'M8 12h8', 'M8 16h4'],
  share: ['M6 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z', 'M18 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4z', 'M18 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4z', 'M8 11l8-4', 'M8 13l8 4'],
  chart: ['M4 20V10', 'M10 20V4', 'M16 20v-7', 'M22 20H2'],
  calendar: ['M4 5h16v15H4z', 'M4 10h16', 'M9 3v4', 'M15 3v4'],
  split: ['M4 12h6', 'M10 12l5-6h5', 'M10 12l5 6h5', 'M10 12h10'],
  database: ['M4 6c0-3 16-3 16 0v12c0 3-16 3-16 0z', 'M4 6c0 3 16 3 16 0', 'M4 12c0 3 16 3 16 0'],
  check: ['M5 12l5 5 9-10'],
  note: ['M5 4h14v11l-5 5H5z', 'M14 20v-5h5'],
  chat: ['M4 5h16v11H9l-5 4z'],
  arrow: ['M5 12h14', 'M13 6l6 6-6 6'],
};

const Icon = ({ name, size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {(paths[name] ?? paths.database).map((d) => (
      <path key={d} d={d} />
    ))}
  </svg>
);

export default Icon;
