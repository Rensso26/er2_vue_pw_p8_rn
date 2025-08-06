import axios from "axios";

const API_URI = "http://localhost:8081/api/matricula/v1/estudiantes";

const  obtenerTodosEstudiantes = async () => {
   return await axios.get(`${API_URI}`).then(r=>r.data)
}

const obtnerEstudiante = async (cedula) => {
    const estudiante =  axios.get(`${API_URI}`,cedula).then(r=>r.data)
    return estudiante
}

const guardar = async (body) => {
    console.log(body);
    return await axios.post(`${API_URI}`, body).then(r=>r.data)
    
}

export const obtenerTodosEstudiantesFachada = async () => {
    return await obtenerTodosEstudiantes();
}

export const obtenerEstudianteFachada = async (cedula) => {
    return await obtnerEstudiante(cedula);
}

export const guardarEstudianteFachada = async (body) => {
    return await guardar(body);
}