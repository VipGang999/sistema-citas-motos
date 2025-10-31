import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
    const [citas, setCitas] = useState([]);
    const [nuevaCita, setNuevaCita] = useState({
        nombre: '',
        modelo: '',
        servicio: '',
        fecha: ''
    });

    useEffect(() => {
        fetchCitas();
    }, []);

    const fetchCitas = async () => {
        const response = await axios.get('http://localhost:5001/citas');
        setCitas(response.data);
    };

    const agregarCita = async () => {
        await axios.post('http://localhost:5001/citas', nuevaCita);
        setNuevaCita({ nombre: '', modelo: '', servicio: '', fecha: '' });
        fetchCitas();
    };

    return (
        <div style={{ padding: '20px' }}>
            <h1>Moto Rápida - Sistema de Citas</h1>
            
            <div style={{ marginBottom: '20px' }}>
                <h2>Agendar Nueva Cita</h2>
                <input
                    type="text"
                    placeholder="Nombre del cliente"
                    value={nuevaCita.nombre}
                    onChange={(e) => setNuevaCita({...nuevaCita, nombre: e.target.value})}
                />
                <input
                    type="text"
                    placeholder="Modelo de moto"
                    value={nuevaCita.modelo}
                    onChange={(e) => setNuevaCita({...nuevaCita, modelo: e.target.value})}
                />
                <input
                    type="text"
                    placeholder="Servicio solicitado"
                    value={nuevaCita.servicio}
                    onChange={(e) => setNuevaCita({...nuevaCita, servicio: e.target.value})}
                />
                <input
                    type="date"
                    value={nuevaCita.fecha}
                    onChange={(e) => setNuevaCita({...nuevaCita, fecha: e.target.value})}
                />
                <button onClick={agregarCita}>Agendar Cita</button>
            </div>

            <div>
                <h2>Citas Programadas</h2>
                <ul>
                    {citas.map((cita) => (
                        <li key={cita.id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
                            <strong>Cliente:</strong> {cita.nombre} <br/>
                            <strong>Moto:</strong> {cita.modelo} <br/>
                            <strong>Servicio:</strong> {cita.servicio} <br/>
                            <strong>Fecha:</strong> {cita.fecha}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default App;