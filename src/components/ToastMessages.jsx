import { useEffect, useState } from 'react';

const TOAST_TIME_MS = 3100;
const MAX_TOASTS = 2;

export default function ToastMessages() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    let nextId = 1;

    function handleToast(event) {
      const toast = { id: nextId, text: event.detail.text, type: event.detail.type };
      nextId++;
      setToasts((oldToasts) => [...oldToasts, toast].slice(-MAX_TOASTS));
      setTimeout(() => {
        setToasts((oldToasts) => oldToasts.filter((oldToast) => oldToast.id !== toast.id));
      }, TOAST_TIME_MS);
    }

    window.addEventListener('toast', handleToast);
    return () => window.removeEventListener('toast', handleToast);
  }, []);

  return (
    <div id="toast-stack" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast-${toast.type}`} role="status">
          <span className="toast-bar"></span>
          <p className="toast-message">{toast.text}</p>
        </div>
      ))}
    </div>
  );
}