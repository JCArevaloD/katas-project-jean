import axios from "axios";
const API_URL = process.env.REACT_APP_API_URL;

export const rateParticipantService = async (grade) => {
    console.log(`Intento de calificación por parte del jurado ${grade.selectedJudge} calificando al participante: ${grade.selectedParticipant}`);
    console.log(grade);
    
    return await axios.post(`${API_URL}/api/grade/rateparticipant`, grade);
};

export const getResultsService = async () => {
    console.log('Obteniendo resultados...' );
    return await axios.get(`${API_URL}/api/grade/getresults`);
};
