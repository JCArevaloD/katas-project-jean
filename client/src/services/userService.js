import axios from "axios";
const API_URL = process.env.REACT_APP_API_URL;

export const addUserService = async (user) => {
    console.log('Intentando registrar usuario:', user);
    return await axios.post(`${API_URL}/api/user/adduser`, user);
};

export const deleteUserService = async (user) => {
    console.log('Intentando eliminar usuario:', user);
    return await axios.delete(`${API_URL}/api/user/deleteuser/${user.userId}`);
};

export const getJudgesService = async () => {
    console.log('Obteniendo jurados...' );
    return await axios.get(`${API_URL}/api/user/getjudges`);
};

export const getParticipantsService = async () => {
    console.log('Obteniendo participantes...' );
    return await axios.get(`${API_URL}/api/user/getparticipants`);
};
