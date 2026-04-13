const db = require('../config/database');

const run = (query, params = []) =>
  new Promise((resolve, reject) => {
    db.run(query, params, function onResult(error) {
      if (error) {
        reject(error);
      } else {
        resolve({ id: this.lastID, changes: this.changes });
      }
    });
  });

const get = (query, params = []) =>
  new Promise((resolve, reject) => {
    db.get(query, params, (error, row) => {
      if (error) {
        reject(error);
      } else {
        resolve(row);
      }
    });
  });

async function createUser({ name, email, passwordHash }) {
  const result = await run(
    'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
    [name, email, passwordHash]
  );

  return findUserById(result.id);
}

function findUserByEmail(email) {
  return get(
    'SELECT id, name, email, password, created_at FROM users WHERE email = ?',
    [email]
  );
}

function findUserById(id) {
  return get(
    'SELECT id, name, email, created_at FROM users WHERE id = ?',
    [id]
  );
}

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
};
