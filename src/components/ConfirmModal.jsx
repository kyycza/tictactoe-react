import Modal from './Modal.jsx';

export default function ConfirmModal({
  id,
  title,
  message,
  confirmText,
  cancelText,
  isDanger = false,
  onConfirm,
  onCancel,
}) {
  const actions = (
    <>
      <button type="button" className="btn btn-secondary" autoFocus onClick={onCancel}>
        {cancelText}
      </button>
      <button type="button" className={`btn ${isDanger ? 'btn-danger' : 'btn-primary'}`} onClick={onConfirm}>
        {confirmText}
      </button>
    </>
  );

  return (
    <Modal id={id} title={title} hasCloseButton={false} actions={actions} onClose={onCancel}>
      <p className="modal-message">{message}</p>
    </Modal>
  );
}