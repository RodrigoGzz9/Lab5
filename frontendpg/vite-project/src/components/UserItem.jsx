import React from 'react';

const UserItem = ({ user, onDelete, onEdit }) => {
  return (
    <div className="user-item">
      <div className="user-info">
        <h3>👤 {user.name}</h3>
        <p>
          <strong>Número de Cuenta:</strong><br />
          {user.num_cuenta || 'No especificado'}
        </p>
        <p>
          <strong>Edad:</strong><br />
          {user.edad || 'No especificada'}
        </p>
      </div>
      <div className="user-actions">
        <button onClick={onEdit} className="edit-btn">
          ✏️ Editar
        </button>
        <button onClick={onDelete} className="delete-btn">
          🗑️ Eliminar
        </button>
      </div>
    </div>
  );
};

export default UserItem;
