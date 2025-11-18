import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL;

const GetResults = () => {
  const [results, setResults] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResults = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_URL}/api/grade/getresults`);
        setResults(response.data);
      } catch (err) {
        console.error("Error obteniendo resultados:", err);
        setError("No se pudieron cargar los resultados.");
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, []);

  const generateSummaryJSON = () => {
    const sorted = Object.entries(results)
        .sort(([, a], [, b]) => b.finalGrade - a.finalGrade);

    const resumen = sorted.map(([participantId, data], index) => {
        const position = index + 1;

        return {
        position,
        participantId,
        name: data.name,
        profileGradeSum: data.profileGradeSum,
        communicationGradeSum: data.communicationGradeSum,
        technicalGradeSum: data.technicalGradeSum,
        finalGrade: Number(data.finalGrade.toFixed(2)),
        approved: data.approved
        };
    });

    const jsonString = JSON.stringify(resumen, null, 2);
    const blob = new Blob([jsonString], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "JSON con resumen de resultados.json";
    link.click();
  
    // Liberar memoria
    URL.revokeObjectURL(url);
  };


  if (loading) {
    return <p>Cargando resultados...</p>;
  }
  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className='container'>
      <div className='row'>
        <h2 className='ms-1 mt-4 offset-md-2 border rounded p-4 mt-2 shadow'>
          Ranking de Participantes y Resultados Finales
        </h2>
      </div>

      <div className="ms-1 list-group mt-4 offset-md-2 border rounded p-4 mt-2 shadow">
        {Object.keys(results).length === 0 ? (
          <li className="list-group-item bg-transparent text-white">
            <p>No hay resultados disponibles.</p>
          </li>
        ) : (
          <table className="table table-dark table-striped border rounded" style={{ fontSize: "1.1rem" }}>
            <thead style={{ fontSize: "1.1rem" }}>
              <tr>
                <th>Pos</th>
                <th>ID del Participante</th>
                <th>Nombre del Participante</th>
                <th>Calificación CV/Perfil del Candidato</th>
                <th>Calificación de Habilidad Comunicativa</th>
                <th>Calificación de Conocimiento Técnico y Desarrollo</th>
                <th>Nota Final</th>
                <th>Aprobado (&gt;75%)?</th>
              </tr>
            </thead>

            <tbody style={{ fontSize: "1.0rem" }}>
              {Object.entries(results)
                .sort(([, a], [, b]) => b.finalGrade - a.finalGrade)
                .map(([participantId, data], index) => {
                  const position = index + 1;

                  return (
                    <tr key={participantId}>
                      <td>{position}</td>
                      <td>{participantId}</td>
                      <td>{data.name}</td>
                      <td>{data.profileGradeSum}</td>
                      <td>{data.communicationGradeSum}</td>
                      <td>{data.technicalGradeSum}</td>
                      <td>{data.finalGrade.toFixed(2)}</td>
                      <td>{data.approved ? "Sí" : "No"}</td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        )}
        <button 
            className="btn btn-info mt-3" 
            onClick={() => {
                const summary = generateSummaryJSON();
                console.log(summary);
                alert("Resumen generado en consola como JSON");
            }}
            >
            Generar JSON de Resumen
        </button>
      </div>
    </div>
  );
};

export default GetResults;