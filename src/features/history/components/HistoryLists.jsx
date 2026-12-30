import HistoryTabs from './HistoryTabs.jsx';
import PlayerList from './PlayerList.jsx';
import RoomList from './RoomList.jsx';

export default function HistoryLists({ activeTab, page, onTabChange, onPageChange, onSelectPlayer, onSelectRoom }) {
  return (
    <>
      <HistoryTabs activeTab={activeTab} onChange={onTabChange} />
      {activeTab === 'player' ? (
        <PlayerList key={page} page={page} onPageChange={onPageChange} onSelectPlayer={onSelectPlayer} />
      ) : (
        <RoomList onSelectRoom={onSelectRoom} />
      )}
    </>
  );
}
