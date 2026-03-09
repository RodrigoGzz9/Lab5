import React, { useState, useEffect } from 'react';
import { createUser, updateUser } from '../services/api.js';
const UserForm = ({ user, onSubmitSuccess, onCancel }) => {
const [formData, setFormData] = useState({
name: '',
contrasena: '',
num_cuenta: '',
edad: ''
});
const [submitting, setSubmitting] = useState(false);
const [error, setError] = useState(null);
useEffect(() => {
if (user) {
setFormData({
name: user.name || '',
contrasena: user.contrasena || '',
num_cuenta: user.num_cuenta || '',
edad: user.edad || ''
});
}
}, [user]);
const handleChange = (e) => {
const { name, value } = e.target;
setFormData({
...formData,
[name]: value
});
};
const handleSubmit = async (e) => {
e.preventDefault();
if (!formData.name.trim()) {
setError('El nombre del usuario es obligatorio');
return;
}
setSubmitting(true);
setError(null);

try {
if (user) {
await updateUser(user.id, formData);
} else {
await createUser(formData);
}
setFormData({ name: '', contrasena: '', num_cuenta: '', edad: '' });
if (onSubmitSuccess) onSubmitSuccess();
} catch (err) {
setError('Error al guardar el usuario');
} finally {
setSubmitting(false);
}
};
return (
    <form onSubmit={handleSubmit} className="user-form">
      {error && <div className="error">⚠️ {error}</div>}
      <div className="form-group">
        <label htmlFor="name">🏙️ Nombre del Usuario *</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          disabled={submitting}
          placeholder="Ingrese el nombre del usuario"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="contrasena">🔒 Contraseña *</label>
        <input
          type="password"
          id="contrasena"
          name="contrasena"
          value={formData.contrasena}
          onChange={handleChange}
          disabled={submitting}
          placeholder="Ingrese la contraseña"
        />
      </div>
      <div className="form-group">
        <label htmlFor="num_cuenta">� Número de Cuenta</label>
        <input
          type="text"
          id="num_cuenta"
          name="num_cuenta"
          value={formData.num_cuenta}
          onChange={handleChange}
          disabled={submitting}
          placeholder="Ingrese el número de cuenta"
        />
      </div>
      <div className="form-group">
        <label htmlFor="edad">🎂 Edad</label>
        <input
          type="number"
          id="edad"
          name="edad"
          value={formData.edad}
          onChange={handleChange}
          disabled={submitting}
          placeholder="Ingrese la edad"
        />
      </div>
      <div className="form-actions">
        <button type="submit" disabled={submitting}>
          {submitting ? '⏳ Guardando...' : user ? '✓ Actualizar' : '+ Crear Usuario'}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} disabled={submitting}>
            ✕ Cancelar
          </button>
        )}
      </div>
    </form>
  );
};
export default UserForm;