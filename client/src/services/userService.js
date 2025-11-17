import axios from "axios";
const API_URL = process.env.REACT_APP_API_URL;

export const addUserService = async (user) => {
    console.log('Intentado registrar usuario:', user);
    return await axios.post(`${API_URL}/api/user/adduser`, user);
};