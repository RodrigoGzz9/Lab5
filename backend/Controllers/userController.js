const pool = require('../db');
// Obtener todos los usuarios
exports.getAllUsers = async (req, res) => {
try {
const result = await pool.query('SELECT * FROM usuario ORDER BY name');
res.json(result.rows);
} catch (error) {
console.error('Error al obtener los usuarios:', error);
res.status(500).json({ error: 'Error al obtener los usuarios' });
}
};
// Obtener un usuario por ID
exports.getUserById = async (req, res) => {
try {
const result = await pool.query('SELECT * FROM usuario WHERE id = $1', [req.params.id]);
if (result.rows.length === 0) {
return res.status(404).json({ error: 'Usuario no encontrado' });
}
res.json(result.rows[0]);
} catch (error) {
console.error('Error al obtener el usuario:', error);
res.status(500).json({ error: 'Error al obtener el usuario' });
}
};
// Crear un nuevo usuario
exports.createUser = async (req, res) => {
const { name, contrasena, num_cuenta, edad } = req.body;
// Validación básica
if (!name) {
return res.status(400).json({ error: 'El nombre del usuario es obligatorio' });
}
try {
const result = await pool.query(
'INSERT INTO usuario (name, contrasena, num_cuenta, edad) VALUES ($1, $2, $3, $4) RETURNING *',
[name, contrasena, num_cuenta, edad]
);
res.status(201).json(result.rows[0]);
} catch (error) {
console.error('Error al crear el usuario:', error);
res.status(500).json({ error: 'Error al crear el usuario' });
}
};

// Actualizar un usuario existente
exports.updateUser = async (req, res) => {
const { name, contrasena, num_cuenta, edad } = req.body;
const userId = req.params.id;
// Validación básica
if (!name) {
return res.status(400).json({ error: 'El nombre del usuario es obligatorio' });
}
try {
// Verificar si el usuario existe
const checkResult = await pool.query('SELECT * FROM usuario WHERE id = $1', [userId]);
if (checkResult.rows.length === 0) {
return res.status(404).json({ error: 'Usuario no encontrado' });
}
// Actualizar el usuario
const updateResult = await pool.query(
'UPDATE usuario SET name = $1, contrasena = $2, num_cuenta = $3, edad = $4 WHERE id = $5 RETURNING *',
[name, contrasena, num_cuenta, edad, userId]
);
res.json(updateResult.rows[0]);
} catch (error) {
console.error('Error al actualizar el usuario:', error);
res.status(500).json({ error: 'Error al actualizar el usuario' });
}
};
// Eliminar un usuario
exports.deleteUser = async (req, res) => {
const userId = req.params.id;
try {
// Verificar si el usuario existe
const checkResult = await pool.query('SELECT * FROM usuario WHERE id = $1', [userId]);
if (checkResult.rows.length === 0) {
return res.status(404).json({ error: 'Usuario no encontrado' });
}
// Eliminar el usuario
await pool.query('DELETE FROM usuario WHERE id = $1', [userId]);
res.json({ message: 'Usuario eliminado con éxito' });
} catch (error) {
console.error('Error al eliminar el usuario:', error);
res.status(500).json({ error: 'Error al eliminar el usuario' });
}
};
