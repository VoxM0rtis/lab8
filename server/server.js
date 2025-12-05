import express from 'express';

// REST‑сервер на Express
const app = express();
// Порт по умолчанию — 5174 используется и в api.js
const PORT = process.env.PORT || 5174;

// Разрешаем запросы с любого origin и стандартные методы
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

// для разбора JSON‑тел в запросах
app.use(express.json());

// «Память» сервера в оперативке
let users = []; // пользователь: {id, email, password, profile: {name}, role, status}
let feedback = []; // отзыв: {id, userId, name, message, createdAt, status}
let idCounter = 1;

// Предзаполненный администратор для лабораторной 8
users.push({
  id: idCounter++,
  email: 'admin@admin.admin',
  password: 'admin1',
  profile: { name: 'Admin' },
  role: 'admin',
  status: 'active',
});

// Вспомогательная функция поиска пользователя по email
const findUserByEmail = (email) => users.find(u => u.email === email);

// === Блок авторизации (Auth) ===
// Регистрация и вход пользователя
app.post('/auth/register', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'Требуются email и пароль' });
  if (findUserByEmail(email)) return res.status(409).json({ error: 'Пользователь с таким email уже существует' });
  const user = {
    id: idCounter++,
    email,
    password,
    profile: { name: email.split('@')[0] },
    // все зарегистрированные пользователи — обычные пользователи
    role: 'user',
    status: 'active',
  };
  users.push(user);
  res.status(201).json({ id: user.id, email: user.email, profile: user.profile, role: user.role, status: user.status });
});

app.post('/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  const user = findUserByEmail(email);
  if (!user || user.password !== password) return res.status(401).json({ error: 'Неверный email или пароль' });
  if (user.status === 'blocked') return res.status(403).json({ error: 'Пользователь заблокирован' });
  res.json({ id: user.id, email: user.email, profile: user.profile, role: user.role, status: user.status });
});

// === Блок пользователей (Users) ===
// Получение и обновление профиля пользователя
app.get('/users', (req, res) => {
  res.json(users.map(u => ({
    id: u.id,
    email: u.email,
    profile: u.profile,
    role: u.role,
    status: u.status,
  })));
});

app.get('/users/:id', (req, res) => {
  const user = users.find(u => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ error: 'Пользователь не найден' });
  res.json({ id: user.id, email: user.email, profile: user.profile, role: user.role, status: user.status });
});

app.put('/users/:id', (req, res) => {
  const user = users.find(u => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ error: 'Пользователь не найден' });
  const { profile, role, status } = req.body || {};
  if (profile) {
    user.profile = { ...user.profile, ...profile };
  }
  if (role !== undefined) {
    user.role = role;
  }
  if (status !== undefined) {
    user.status = status;
  }
  res.json({ id: user.id, email: user.email, profile: user.profile, role: user.role, status: user.status });
});

app.delete('/users/:id', (req, res) => {
  const idx = users.findIndex(u => u.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Пользователь не найден' });
  const [removed] = users.splice(idx, 1);
  // при удалении пользователя удаляем и его отзывы
  feedback = feedback.filter(f => f.userId !== removed.id);
  res.json({ id: removed.id });
});

// === Блок отзывов (Feedback) ===
// Получение списка, добавление, изменение и удаление отзывов
app.get('/feedback', (req, res) => {
  res.json(feedback.slice().sort((a,b)=>b.createdAt - a.createdAt));
});

app.post('/feedback', (req, res) => {
  const { userId, name, message } = req.body || {};
  if (!name || !message) return res.status(400).json({ error: 'Требуются имя и сообщение' });
  const item = { id: idCounter++, userId: userId || null, name, message, createdAt: Date.now(), status: 'active' };
  feedback.unshift(item);
  res.status(201).json(item);
});

app.put('/feedback/:id', (req, res) => {
  const item = feedback.find(f => f.id === Number(req.params.id));
  if (!item) return res.status(404).json({ error: 'Отзыв не найден' });
  const { name, message, status } = req.body || {};
  if (name !== undefined) item.name = name;
  if (message !== undefined) item.message = message;
  if (status !== undefined) item.status = status;
  res.json(item);
});

app.delete('/feedback/:id', (req, res) => {
  const idx = feedback.findIndex(f => f.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Отзыв не найден' });
  const [removed] = feedback.splice(idx, 1);
  res.json(removed);
});

// Для быстрой проверки, что сервер запущен
app.get('/', (_, res) => res.send('REST‑сервер лаб 6 запущен'));

// Запуск сервера
app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});
