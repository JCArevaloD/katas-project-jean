import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { getJudgesService, deleteUserService } from "../services/userService";
import axios from "axios";

const GetJudges = () => {
    const [judges, setJudges] = useState([]);

    async function deleteUser(user) {
        try {
            console.log(`/api/user/deleteuser/${user.userId}`);
            const res = await deleteUserService(user);
            console.log("Usuario eliminado exitosamente:", res.data);
            Swal.fire({
                title: 'Éxito!',
                text: `Usuario con Id ${user.userId} eliminado exitosamente`,
                icon: 'success',
                confirmButtonText: 'Hecho',
            }).then((result) => {
                if (result.isConfirmed) {
                    window.location.reload();
                }
            });

        } catch (error) {
            console.error(`Error al eliminar usuario: ` + error);
            Swal.fire({
                title: '¡Error!',
                text: `Error al eliminar usuario con Id ${user.userId}: ` + error,
                icon: 'error',
                confirmButtonText: 'OK',
            }).then((result) => {
                if (result.isConfirmed) {
                    window.location.reload();
                }
            });
        }
    }

    useEffect(() => {
        getJudgesService()
        .then(res=> {
            if (res.data.length === 0) {
                Swal.fire("Información", "No hay jurados registrados.", "info");
                return;
            } else {
                console.log(res.data);
                setJudges(res.data);
            }
        })
        .catch((error) => {
            Swal.fire("Error", "No se pudieron obtener los jurados", "error");
            console.error('Error al obtener los jurados:', error);
        });
    }, []);

     return (
        <div className='container'>
            <div className='row'>
                <h2 className='ms-1 mt-4 offset-md-2 border rounded p-4 mt-2 shadow'>
                    Lista de Jurados
                </h2>
            </div>

            <div className="ms-1 list-group mt-4 offset-md-2 border rounded p-4 mt-2 shadow">
                <ul className="list-group">

                    {judges.length === 0 ? (
                        <li className="list-group-item bg-transparent text-white">
                            No hay jurados registrados.
                        </li>
                    ) : (
                        judges.map(user => (
                            <li
                                key={user._id}
                                className="list-group-item bg-transparent text-white d-flex justify-content-between align-items-center"
                            >
                                <span style={{ width: "15%" }}>
                                    {user.userId}
                                </span>
                                <span style={{ width: "35%" }}>
                                    {user.name}
                                </span>

                                <span style={{ width: "30%" }}>
                                    {user.email}
                                </span>

                                <span style={{ width: "20%" }}>
                                    {user.userType}
                                </span>

                                {/* <Link 
                                    to={`/edituser/${user.userId}`} 
                                    className="btn btn-primary btn-sm me-2"
                                >
                                    Edit
                                </Link> */}

                               <button onClick={() => deleteUser(user)} className="btn btn-danger me-1" style={{ width: "10%" }}>Eliminar</button>
                            </li>
                        ))
                    )}

                </ul>
            </div>
        </div>
    );
}

export default GetJudges;