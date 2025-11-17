import React, { useState } from "react";
import Swal from "sweetalert2";
import uniqid from "uniqid";
import { addUserService } from "../services/userService";

const AddUser = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [userType, setUserType] = useState("Participante");
    const [userId, setUserId] = useState("");

    const registerUser = async () => {
        const user = {
            id: uniqid(),
            name,
            userId,
            email,
            userType,
        };

        try {
            const res = await addUserService(user);

            Swal.fire({
                title: "¡Éxito!",
                text: "Usuario registrado exitosamente",
                icon: "success",
                confirmButtonText: "OK",
            }).then(() => window.location.reload());

            console.log("Usuario registrado:", res.data);

        } catch (err) {
            console.error("Error registrando usuario:", err);
            Swal.fire("Error", "No se pudo registrar el usuario", "error");
        }
    };

    return (
            <div className="container">
                <div className='row'>
                <h2 className='ms-1 mt-4 offset-md-2 border rounded p-4 mt-2 shadow'>
                    Registrar Usuario
                </h2>
            </div>
            <div className="row">
                <div className="ms-1 mt-4 offset-md-3 border rounded p-4 mt-2 shadow">

                    <div className="mb-3">
                        <label className="form-label">Nombre</label>
                        <input 
                            type="text"
                            className="form-control"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Correo Electrónico</label>
                        <input 
                            type="text"
                            className="form-control"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Identificación</label>
                        <input 
                            type="text"
                            className="form-control"
                            value={userId}
                            onChange={(e) => setUserId(e.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Tipo de Usuario</label>
                        <select
                            className="form-select form-select-md mb-3"
                            value={userType}
                            onChange={(e) => setUserType(e.target.value)}
                        >
                            <option value="Participante">Participante</option>
                            <option value="Jurado">Jurado</option>
                        </select>
                    </div>

                    <button onClick={registerUser} className="btn btn-outline-primary">
                        Registrar
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddUser;