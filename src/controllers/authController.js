const bcrypt = require('bcrypt');
const userModel = require('../models/userModel');

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function buildSessionUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
  };
}

async function register(req, res) {
  try {
    const name = String(req.body.name || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Preencha nome, email e senha.' });
    }

    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Email invalido.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'A senha deve ter no minimo 6 caracteres.' });
    }

    const existingUser = await userModel.findUserByEmail(email);
    if (existingUser) {
      return res.status(409).json({ message: 'Este email ja esta cadastrado.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const newUser = await userModel.createUser({ name, email, passwordHash });

    req.session.user = buildSessionUser(newUser);

    return res.status(201).json({
      message: 'Cadastro realizado com sucesso.',
      user: req.session.user,
    });
  } catch (error) {
    console.error('Erro no cadastro:', error);
    return res.status(500).json({ message: 'Erro interno ao cadastrar usuario.' });
  }
}

async function login(req, res) {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');

    if (!email || !password) {
      return res.status(400).json({ message: 'Informe email e senha.' });
    }

    const user = await userModel.findUserByEmail(email);
    if (!user) {
      return res.status(401).json({ message: 'Email ou senha invalidos.' });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ message: 'Email ou senha invalidos.' });
    }

    req.session.user = buildSessionUser(user);

    return res.status(200).json({
      message: 'Login realizado com sucesso.',
      user: req.session.user,
    });
  } catch (error) {
    console.error('Erro no login:', error);
    return res.status(500).json({ message: 'Erro interno ao realizar login.' });
  }
}

function logout(req, res) {
  if (!req.session) {
    return res.status(200).json({ message: 'Logout realizado.' });
  }

  req.session.destroy((error) => {
    if (error) {
      console.error('Erro ao encerrar sessao:', error);
      return res.status(500).json({ message: 'Nao foi possivel encerrar a sessao.' });
    }

    res.clearCookie('connect.sid');
    return res.status(200).json({ message: 'Logout realizado com sucesso.' });
  });
}

async function me(req, res) {
  try {
    if (!req.session || !req.session.user) {
      return res.status(401).json({ message: 'Usuario nao autenticado.' });
    }

    const user = await userModel.findUserById(req.session.user.id);
    if (!user) {
      return res.status(401).json({ message: 'Sessao invalida.' });
    }

    req.session.user = buildSessionUser(user);

    return res.status(200).json({ user: req.session.user });
  } catch (error) {
    console.error('Erro ao buscar sessao:', error);
    return res.status(500).json({ message: 'Erro interno ao validar sessao.' });
  }
}

module.exports = {
  register,
  login,
  logout,
  me,
};

