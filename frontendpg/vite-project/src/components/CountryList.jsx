import React, { useState, useEffect } from 'react';
import { getCountries, deleteCountry } from '../services/api';
import CountryItem from './CountryItem';
import CountryForm from './CountryForm';
const CountryList = () => {
const [countries, setCountries] = useState([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);
const [editingId, setEditingId] = useState(null);
const fetchCountries = async () => {
setLoading(true);
try {
const data = await getCountries();
setCountries(data);
setError(null);
} catch (err) {
setError('Error al cargar los países');
} finally {
setLoading(false);
}
};
useEffect(() => {
fetchCountries();
}, []);
const handleDelete = async (id) => {
if (window.confirm('¿Estás seguro de que quieres eliminar este país?')) {
try {
await deleteCountry(id);
setCountries(countries.filter(country => country.id !== id));
} catch (err) {
setError('Error al eliminar el país');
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

if (loading) return <div style={{ color: 'white', fontSize: '1.2rem', padding: '2rem', textAlign: 'center' }}>⏳ Cargando países...</div>;
if (error) return <div className="error">❌ {error}</div>;
return (
  <div className="country-list">
    <h2>📍 Gestor de Países</h2>
    {!editingId && (
      <div className="new-country">
        <h3>➕ Agregar Nuevo País</h3>
        <CountryForm onSubmitSuccess={handleFormSubmit} />
      </div>
    )}
    <div className="countries">
      {countries.length === 0 ? (
        <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'white', fontSize: '1.1rem', padding: '2rem' }}>
          📭 No hay países registrados aún.
        </p>
      ) : (
        countries.map(country => (
          <div key={country.id}>
            {editingId === country.id ? (
              <div className="edit-form">
                <h3>✏️ Editar País</h3>
                <CountryForm
                  country={country}
                  onSubmitSuccess={handleFormSubmit}
                  onCancel={handleCancelEdit}
                />
              </div>
            ) : (
              <CountryItem
                country={country}
                onDelete={() => handleDelete(country.id)}
                onEdit={() => handleEdit(country.id)}
              />
            )}
          </div>
        ))
      )}
    </div>
  </div>
);
};
export default CountryList