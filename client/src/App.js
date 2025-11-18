import logo2 from './logo.svg';
import './App.css';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import AddUser from './components/AddUser.jsx';
import GetJudges from './components/GetJudges.jsx';
import GetParticipants from './components/GetParticipants.jsx';
import GetResults from './components/GetResults.jsx';
import RateParticipant from './components/RateParticipant.jsx';
// import { useState } from 'react';
// import Swal from "sweetalert2";

function App() {
  // const [inputValue, setInputValue] = useState("");
  return (
    <div className="App">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
          <div className="container-fluid">
            <a className="navbar-brand" href="/">Inicio</a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarSupportedContent" style={{ color: "cyan" }}>
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <a className="nav-link" href="adduser">Registrar Usuario</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="getresults">Ranking de Participantes y Resultados</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="getjudges">Lista de Jurados</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="getparticipants">Lista de Participantes</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="rateparticipant">Calificar Participante</a>
                </li>
                <li className="nav-item">
                  <img src={logo2} className="App-logo2" width="10%" height="10%" alt="logo" />
                </li>
              </ul>
            </div>
          </div>
        </nav>
      <header className="App-header">
        <h1>Plataforma de Optimización y Evaluación de KATAS Técnicas</h1>
        <BrowserRouter>
          <Routes>
            <Route path='/adduser' element={<AddUser/>}></Route>
            <Route path='/getjudges' element={<GetJudges/>}></Route>
            <Route path='/getparticipants' element={<GetParticipants/>}></Route>
            <Route path='/rateparticipant' element={<RateParticipant/>}></Route>
            <Route path='/getresults' element={<GetResults/>}></Route>
          </Routes>
        </BrowserRouter>
        <p>
          App desarrollada por <code>Jean Carlo Arevalo Diaz</code>.
        </p>
        <a
          className="App-link"
          href="https://github.com/JCArevaloD/katas-project-jean.git"
          target="_blank"
          rel="noopener noreferrer"
        >
          Link del repo de GitHub
        </a>
          <img src={logo2} className="App-logo" width="10%" height="10%" alt="logo" />
      </header>
    </div>
  );
}

export default App;
