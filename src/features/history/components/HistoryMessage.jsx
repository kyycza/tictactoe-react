import StatusText from '../../../components/StatusText.jsx';

export default function HistoryMessage({ text, isError = false }) {
  return (
    <p className={`history-message ${isError ? 'is-error' : ''}`} role={isError ? 'alert' : 'status'}>
      <StatusText text={text} />
    </p>
  );
}
