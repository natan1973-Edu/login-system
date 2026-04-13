const registerForm = document.getElementById('register-form');
const loginForm = document.getElementById('login-form');
const logoutBtn = document.getElementById('logout-btn');
const sessionPanel = document.getElementById('session-panel');
const messageBox = document.getElementById('message');

const userId = document.getElementById('user-id');
const userName = document.getElementById('user-name');
const userEmail = document.getElementById('user-email');

function showMessage(text, type = 'success') {
  messageBox.textContent = text;
  messageBox.classList.remove('hidden', 'success', 'error');
  messageBox.classList.add(type);
}

function clearMessage() {
  messageBox.classList.add('hidden');
  messageBox.textContent = '';
  messageBox.classList.remove('success', 'error');
}

function renderUser(user) {
  sessionPanel.classList.remove('hidden');
  userId.textContent = user.id;
  userName.textContent = user.name;
  userEmail.textContent = user.email;
}

function clearUser() {
  sessionPanel.classList.add('hidden');
  userId.textContent = '-';
  userName.textContent = '-';
  userEmail.textContent = '-';
}

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Erro na requisicao.');
  }

  return data;
}

async function loadSession() {
  try {
    const data = await request('/api/auth/me', { method: 'GET' });
    renderUser(data.user);
  } catch (error) {
    clearUser();
  }
}

registerForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  clearMessage();

  const formData = new FormData(registerForm);
  const payload = {
    name: formData.get('name'),
    email: formData.get('email'),
    password: formData.get('password'),
  };

  try {
    const data = await request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    showMessage(data.message, 'success');
    registerForm.reset();
    renderUser(data.user);
  } catch (error) {
    showMessage(error.message, 'error');
  }
});

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  clearMessage();

  const formData = new FormData(loginForm);
  const payload = {
    email: formData.get('email'),
    password: formData.get('password'),
  };

  try {
    const data = await request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    showMessage(data.message, 'success');
    loginForm.reset();
    renderUser(data.user);
  } catch (error) {
    showMessage(error.message, 'error');
  }
});

logoutBtn.addEventListener('click', async () => {
  clearMessage();

  try {
    const data = await request('/api/auth/logout', { method: 'POST' });
    showMessage(data.message, 'success');
    clearUser();
  } catch (error) {
    showMessage(error.message, 'error');
  }
});

loadSession();
