// src/services/api.js
import axios from 'axios';
const API_URL = 'http://localhost:5555/api/users';
export const getUsers = async () => {
try {
const response = await axios.get(API_URL);
return response.data;
} catch (error) {
console.error('Error al obtener los usuarios:', error);
throw error;
}
};
export const getUser = async (id) => {
try {
const response = await axios.get(`${API_URL}/${id}`);
return response.data;
} catch (error) {
console.error('Error al obtener el usuario:', error);
throw error;
}
};
export const createUser = async (user) => {
try {
const response = await axios.post(API_URL, user);
return response.data;
} catch (error) {
console.error('Error al crear el usuario:', error);
throw error;
}
};
export const updateUser = async (id, user) => {
try {
const response = await axios.put(`${API_URL}/${id}`, user);
return response.data;
} catch (error) {
console.error('Error al actualizar el usuario:', error);
throw error;
}
};
export const deleteUser = async (id) => {
try {
const response = await axios.delete(`${API_URL}/${id}`);
return response.data;
} catch (error) {
console.error('Error al eliminar el usuario:', error);
throw error;
}
};