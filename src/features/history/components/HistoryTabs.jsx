const TABS = [
  { id: 'player', text: 'BY PLAYER' },
  { id: 'room', text: 'BY ROOM' },
];

export default function HistoryTabs({ activeTab, onChange }) {
  return (
    <div className="history-tabs" role="tablist">
      {TABS.map((item) => (
        <button
          key={item.id}
          type="button"
          role="tab"
          aria-selected={item.id === activeTab}
          className={`btn history-tab ${item.id === activeTab ? 'is-active' : ''}`}
          onClick={() => onChange(item.id)}
        >
          {item.text}
        </button>
      ))}
    </div>
  );
}
