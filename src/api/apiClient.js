const API_URL = import.meta.env.VITE_API_URL;

const ERROR_MESSAGES = {
  400: 'The request is invalid.',
  404: 'Record not found.',
  500: 'The server ran into an unexpected exception.',
};

async function sendRequest(path, options) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, options);
  } catch {
    throw new Error('Could not reach the game server. Make sure Spring Boot is running.');
  }

  if (response.status === 204) return null;

  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw createError(response.status, body);
  return body;
}

function createError(status, body) {
  const message = body.msg || ERROR_MESSAGES[status] || 'Something went wrong.';
  const details = body.details ? body.details.join(' ') : '';
  const error = new Error(`${message} ${details}`.trim());
  error.status = status;
  error.details = details;
  return error;
}

export function get(path) {
  return sendRequest(path, { cache: 'no-store' });
}

export function post(path, data) {
  if (!data) return sendRequest(path, { method: 'POST' });
  return sendRequest(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}

export async function getPage(path, page, size) {
  const result = await get(`${path}?page=${page}&size=${size}`);
  return result || { list: [], totalItems: 0, totalPages: 0 };
}

export function postWhileClosing(path) {
  fetch(`${API_URL}${path}`, { method: 'POST', keepalive: true }).catch(() => {});
}