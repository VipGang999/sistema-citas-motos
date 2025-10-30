import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
    const [pacientes, setPacientes] = useState([]);
    const [nuevoPaciente, setNuevoPaciente] = useState({
        nombre: '',
        telefono: '',
        tratamiento: '',
        observaciones: ''
    });

    useEffect(() => {
        fetchPacientes();
    }, []);

    const fetchPacientes = async () => {
        const response = await axios.get('http://localhost:5002/pacientes');
        setPacientes(response.data);
    };

    const agregarPaciente = async () => {
        await axios.post('http://localhost:5002/pacientes', nuevoPaciente);
        setNuevoPaciente({ nombre: '', telefono: '', tratamiento: '', observaciones: '' });
        fetchPacientes();
    };

    return (
        <div style={{ padding: '20px' }}>
            <h1>Sonrisa Perfecta - Gestión de Pacientes</h1>
            
            <div style={{ marginBottom: '20px' }}>
                <h2>Registrar Nuevo Paciente</h2>
                <input
                    type="text"
                    placeholder="Nombre completo"
                    value={nuevoPaciente.nombre}
                    onChange={(e) => setNuevoPaciente({...nuevoPaciente, nombre: e.target.value})}
                />
                <input
                    type="text"
                    placeholder="Teléfono de contacto"
                    value={nuevoPaciente.telefono}
                    onChange={(e) => setNuevoPaciente({...nuevoPaciente, telefono: e.target.value})}
                />
                <input
                    type="text"
                    placeholder="Tratamiento requerido"
                    value={nuevoPaciente.tratamiento}
                    onChange={(e) => setNuevoPaciente({...nuevoPaciente, tratamiento: e.target.value})}
                />
                <textarea
                    placeholder="Observaciones adicionales"
                    value={nuevoPaciente.observaciones}
                    onChange={(e) => setNuevoPaciente({...nuevoPaciente, observaciones: e.target.value})}
                />
                <button onClick={agregarPaciente}>Registrar Paciente</button>
            </div>

            <div>
                <h2>Pacientes Registrados</h2>
                <ul>
                    {pacientes.map((paciente) => (
                        <li key={paciente.id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
                            <strong>Paciente:</strong> {paciente.nombre} <br/>
                            <strong>Teléfono:</strong> {paciente.telefono} <br/>
                            <strong>Tratamiento:</strong> {paciente.tratamiento} <br/>
                            <strong>Observaciones:</strong> {paciente.observaciones}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default App;