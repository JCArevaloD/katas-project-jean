import React, { useEffect, useState } from "react";
import { getParticipantsService, getJudgesService } from "../services/userService";

const SelectUser = ({ userType, value, onChange }) => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        let res;
        if (userType === "Participante") {
          res = await getParticipantsService();
        } else if (userType === "Jurado") {
          res = await getJudgesService();
        } else {
          console.error("Tipo de usuario inválido:", userType);
          return;
        }
        setUsers(res.data);
      } catch (error) {
        console.error(`Error al obtener los ${userType}s:`, error);
      }
    };

    fetchUsers();
  }, [userType]);

  return (
    <select
      className="form-select"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">-- Selecciona {userType} --</option>
      {users.map((u) => (
        <option key={u.userId} value={u.userId}>
          {u.name} ({u.userId})
        </option>
      ))}
    </select>
  );
};

export default SelectUser;