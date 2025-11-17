import React, { useState } from "react";
import SelectUser from "./SelectUser";
import { rateParticipantService } from "../services/rateService";
import Swal from "sweetalert2";

const RateParticipant = () => {
  const [selectedParticipant, setSelectedParticipant] = useState("");
  const [selectedJudge, setSelectedJudge] = useState("");
  const [profileGrade, setProfileGrade] = useState(0);
  const [communicationGrade, setCommunicationGrade] = useState(0);
  const [technicalGrade, setTechnicalGrade] = useState(0);

  const handleSubmit = async () => {
    const grade = {
      selectedParticipant,
      selectedJudge,
      profileGrade,
      communicationGrade,
      technicalGrade,
    };
    try {
        await rateParticipantService(grade);
        Swal.fire({
            title: "¡Éxito!",
            text: "Participante calificado exitosamente",
            icon: "success",
            confirmButtonText: "OK",
        }).then((result) => {
            if (result.isConfirmed) {
                window.location.reload();
            }
        });
    } catch (error) {
        if (error.response && error.response.status === 400) {
            console.info("El participante ya ha sido calificado por este jurado");
            await Swal.fire({
                title: "Atención",
                text: "El participante ya ha sido calificado por este jurado",
                icon: "warning",
                confirmButtonText: "OK",
            });
            return;
        }
        console.error("Error calificando participante:", error);
        await Swal.fire({
        title: "Error",
        text: "Ocurrió un error al calificar al participante",
        icon: "error",
        confirmButtonText: "OK",
        });
    }
  };

  return (
    <div className='container'>
        <div className='row'>
            <h2 className='ms-1 mt-4 offset-md-2 border rounded p-4 mt-2 shadow'>
                Calificar Participante
            </h2>
        </div>
        <div className="ms-1 list-group mt-4 offset-md-2 border rounded p-4 mt-2 shadow">
            <ul className="list-group">
                <li className="list-group-item bg-transparent text-white">
                    <label className="mt-3 mb-1">Jurado:</label>
                    <SelectUser
                        userType="Jurado"
                        value={selectedJudge}
                        onChange={setSelectedJudge}
                    />

                    <label className="mt-3 mb-1">Participante:</label>
                    <SelectUser
                        userType="Participante"
                        value={selectedParticipant}
                        onChange={setSelectedParticipant}
                    />

                    <div className="mt-3" style={{ textAlign: "left" }}>
                        <label className="mt-3 mb-1">Califica el perfil del candidato (10%)</label>
                        <input style={{ width: "20%", textAlign: "center" }}
                        type="number"
                        className="form-control"
                        step=".1"
                        value={profileGrade}
                        onChange={(e) => setProfileGrade(Number(e.target.value))}
                        min={0}
                        max={5}
                        />

                        <label className="mt-3 mb-1">Califica la habilidad de comunicación (35%)</label>
                        <input style={{ width: "20%", textAlign: "center" }}
                        type="number"
                        className="form-control"
                        step=".1"
                        value={communicationGrade}
                        onChange={(e) => setCommunicationGrade(Number(e.target.value))}
                        max={5}
                        min={0}
                        />

                        <label className="mt-3 mb-1">Califica el conocimiento técnico (55%)</label>
                        <input style={{ width: "20%", textAlign: "center" }}
                        type="number"
                        className="form-control"
                        step=".1"
                        value={technicalGrade}
                        onChange={(e) => setTechnicalGrade(Number(e.target.value))}
                        max={5}
                        min={0}
                        />
                    </div>
                </li>
            </ul>
        </div>
        <button className="btn btn-primary mt-3" style={{ textAlign: "center", width: "30%"}} onClick={handleSubmit}>
            Enviar Calificación
        </button>
    </div>
  );
};

export default RateParticipant;