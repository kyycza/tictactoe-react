export function showToast(text, type = 'success') {
  window.dispatchEvent(new CustomEvent('toast', { detail: { text, type } }));
}