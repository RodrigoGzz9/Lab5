import React, { useState, useEffect } from 'react';
import { getUser, deleteUser } from '../services/api';
import UserItem from './UserItem';
import UserForm from './UserForm';
const UserList = () => {
const [users, setUsers] = useState([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);
const [editingId, setEditingId] = useState(null);
const fetchUsers = async () => {
setLoading(true);
try {
const data = await getUsers();
setUsers(data);
setError(null);
} catch (err) {
setError('Error al cargar los usuarios');
} finally {
setLoading(false);
}
};
useEffect(() => {
fetchUsers();
}, []);
const handleDelete = async (id) => {
if (window.confirm('¿Estás seguro de que quieres eliminar este usuario?')) {
try {
await deleteUser(id);
setUsers(users.filter(user => user.id !== id));
} catch (err) {
setError('Error al eliminar el usuario');
}
}
};
const handleEdit = (id) => {
setEditingId(id);
};
const handleCancelEdit = () => {
setEditingId(null);
};
const handleFormSubmit = () => {
fetchCountries();
setEditingId(null);
};

if (loading) return <div style={{ color: 'white', fontSize: '1.2rem', padding: '2rem', textAlign: 'center' }}>⏳ Cargando usuarios...</div>;
if (error) return <div className="error">❌ {error}</div>;
return (
  <div className="user-list">
    <h2>📍 Gestor de Usuarios</h2>
    {!editingId && (
      <div className="new-user">
        <h3> Agregar Nuevo Usuario</h3>
        <UserForm onSubmitSuccess={handleFormSubmit} />
      </div>
    )}
    <div className="users">
      {users.length === 0 ? (
        <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'white', fontSize: '1.1rem', padding: '2rem' }}>
          📭 No hay usuarios registrados aún.
        </p>
      ) : (
        users.map(user => (
          <div key={user.id}>
            {editingId === user.id ? (
              <div className="edit-form">
                <h3>✏️ Editar Usuario</h3>
                <UserForm
                  user={user}
                  onSubmitSuccess={handleFormSubmit}
                  onCancel={handleCancelEdit}
                />
              </div>
            ) : (
              <UserItem
                user={user}
                onDelete={() => handleDelete(user.id)}
                onEdit={() => handleEdit(user.id)}
              />
            )}
          </div>
        ))
      )}
    </div>
  </div>
);
};
export default UserList