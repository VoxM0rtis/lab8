// Базовый адрес простого REST сервера для лабораторной 6
const API_URL = 'http://localhost:5174';

// Общая вспомогательная функция для запросов (использует fetch и промисы)
// Здесь настраиваем заголовки, обрабатываем ошибки и приводим ответ к JSON/тексту
async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  if (!res.ok) {
    let err;
    try { err = await res.json(); } catch {}
    throw new Error(err?.error || `HTTP ${res.status}`);
  }
  const ct = res.headers.get('content-type') || '';
  return ct.includes('application/json') ? res.json() : res.text();
}

// Объект с методами REST API, который используется в слайсах Redux
// Здесь реализованы несколько запросов разных типов: GET, POST, PUT, DELETE
export const api = {
  // POST /auth/register — регистрация пользователя
  register: (data) => request('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
  // POST /auth/login — авторизация пользователя
  login: (data) => request('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
  // GET /users/:id — получить профиль пользователя
  getUser: (id) => request(`/users/${id}`),
  // PUT /users/:id — обновить профиль пользователя
  updateUser: (id, profile) => request(`/users/${id}`, { method: 'PUT', body: JSON.stringify({ profile }) }),
  // GET /users — получить список всех пользователей (для админ-панели)
  listUsers: () => request('/users'),
  // PUT /users/:id — админское обновление пользователя (роль, статус, профиль)
  updateUserMeta: (id, payload) => request(`/users/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  // DELETE /users/:id — удалить пользователя
  deleteUser: (id) => request(`/users/${id}`, { method: 'DELETE' }),
  // GET /feedback — получить список всех отзывов (обратная связь)
  listFeedback: () => request('/feedback'),
  // POST /feedback — добавить новый отзыв
  addFeedback: (payload) => request('/feedback', { method: 'POST', body: JSON.stringify(payload) }),
  // PUT /feedback/:id — обновить существующий отзыв
  updateFeedback: (id, payload) => request(`/feedback/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  // DELETE /feedback/:id — удалить отзыв
  deleteFeedback: (id) => request(`/feedback/${id}`, { method: 'DELETE' }),
};

export default api;
