import './JugadorList.css'

import { useState, useEffect } from 'react'
import CromoJugador from './JugadorCard.jsx';

function ListaJugadores({ onTotalJugadores }){

    const [jugadores, setJugadores] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
      fetch("https://jugadores.up.railway.app/players")
       .then((response) => {
        if (!response.ok) {
          throw new Error("Error al obtener los jugadores.");
        }

        return response.json();
      })
      .then((data) => {
        setJugadores(data.data);

        onTotalJugadores(data.data.length);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setCargando(false);
      });
    }, [onTotalJugadores]);

    if (cargando) {
      return (
        <div className="estado carga">
          <h2>Cargando jugadores...</h2>
        </div>
      );
    }

    if (error) {
      return (
        <div className="estado error">
          <h2>{error}</h2>
        </div>
      );
    }

    if (jugadores.length === 0) {
      return (
        <div className="estado vacio">
          <h2>No se encontraron jugadores.</h2>
        </div>
      );
    }

    return (
      <section className="contenedor-jugadores">
        {jugadores.map((jugador) => (
          <CromoJugador
            key={jugador.id}
            jugador={jugador}
          />
        ))}
      </section>
    );
}

export default ListaJugadores