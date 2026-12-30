export default function HistoryBadge({ text, type }) {
  const isMark = type === 'X' || type === 'O';
  return (
    <span className="history-badge" data-type={type} data-mark={isMark ? type : undefined}>
      {text}
    </span>
  );
}
