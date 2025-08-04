import React, { useEffect, useState } from 'react';
import './Tareas.css';

const Tareas = () => {
  const [tareas, setTareas] = useState([]);
  const [nuevaTarea, setNuevaTarea] = useState('');
  const [mensaje, setMensaje] = useState('');

  const cargarTareas = async () => {
    const token = localStorage.getItem('token');
    try {
      const res = await fetch('http://localhost:8080/api/tareas', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.ok) {
        const data = await res.json();
        setTareas(data);
      } else {
        setMensaje('No se pudo cargar tareas (token inválido o expirado)');
      }
    } catch (error) {
      console.error(error);
      setMensaje('Error al conectar con el servidor');
    }
  };

  const crearTarea = async () => {
    const token = localStorage.getItem('token');
    if (!nuevaTarea.trim()) return;

    try {
      const res = await fetch('http://localhost:8080/api/tareas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ descripcion: nuevaTarea }),
      });

      if (res.ok) {
        setNuevaTarea('');
        cargarTareas();
        setMensaje('Tarea creada exitosamente');
      } else {
        setMensaje('Error al crear la tarea');
      }
    } catch (error) {
      console.error(error);
      setMensaje('Error al conectar con el servidor');
    }
  };

  useEffect(() => {
    cargarTareas();
  }, []);

  return (
    <div className="tareas-container">
      <h2>Mis Tareas</h2>
      <div className="nueva-tarea">
        <input
          type="text"
          value={nuevaTarea}
          onChange={(e) => setNuevaTarea(e.target.value)}
          placeholder="Escribe una nueva tarea"
        />
        <button onClick={crearTarea}>Agregar</button>
      </div>
      {mensaje && <p className="mensaje">{mensaje}</p>}
      <ul>
        {tareas.map((tarea) => (
          <li key={tarea.id}>{tarea.titulo}: {tarea.descripcion}</li>
        ))}
      </ul>
    </div>
  );
};

export default Tareas;
