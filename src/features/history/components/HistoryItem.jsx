import Icon from '../../../components/Icon.jsx';
import HistoryBadge from './HistoryBadge.jsx';

export default function HistoryItem({ badge, title, subtitle, tag, onClick }) {
  return (
    <button type="button" className="history-item" onClick={onClick}>
      <HistoryBadge text={badge.text} type={badge.type} />
      <span className="history-text">
        <span className="history-title">{title}</span>
        <span className="history-subtitle">{subtitle}</span>
      </span>
      {tag && <span className="history-tag">{tag}</span>}
      <Icon name="chevronRight" />
    </button>
  );
}
