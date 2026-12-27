import { useEffect } from 'react';
import Icon from './Icon.jsx';

export default function Modal({
  id,
  title,
  mascot,
  mascotClass = '',
  cardClass = '',
  hasCloseButton = true,
  actions,
  children,
  onClose,
  onBack,
}) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape' && onClose) onClose();
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  function handleOverlayClick(event) {
    if (event.target === event.currentTarget && onClose) onClose();
  }

  return (
    <div id={id} className="overlay" onClick={handleOverlayClick}>
      <div className="modal-wrapper">
        <div className={`modal-card ${cardClass}`} role="dialog" aria-modal="true" aria-label={title}>
          <div className="modal-head">
            {onBack && (
              <button type="button" className="modal-icon-button" aria-label="Back" onClick={onBack}>
                <Icon name="arrowLeft" />
              </button>
            )}
            <h2 className="modal-title">{title}</h2>
            {onClose && hasCloseButton && (
              <button type="button" className="modal-icon-button" aria-label="Close" onClick={onClose}>
                <Icon name="close" />
              </button>
            )}
          </div>
          <div className="modal-body">{children}</div>
          {actions && <div className="modal-actions">{actions}</div>}
        </div>
        {mascot && <img className={`modal-mascot ${mascotClass}`} src={mascot} alt="" />}
      </div>
    </div>
  );
}