export default function StatusText({ text }) {
  if (!text.endsWith('…')) return text;
  return <span className="loading-dots">{text.slice(0, -1)}</span>;
}