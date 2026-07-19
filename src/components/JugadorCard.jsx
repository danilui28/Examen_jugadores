import './JugadorCard.css'

function CromoJugador({ jugador }) {
  return (
    <article className="card">
      <img
        className="card-imagen"
        src={jugador.photoUrl}
        alt={jugador.name}
      />

      <div className="card-info">

        <h2>{jugador.name}</h2>

        <p><strong>Edad:</strong> {jugador.age}</p>

        <p><strong>Nacimiento:</strong> {jugador.birthDate}</p>

        <p><strong>Club:</strong> {jugador.currentClub}</p>

        <p><strong>Selección:</strong> {jugador.nationalTeam}</p>

        <p><strong>Posición:</strong> {jugador.position}</p>

        <div className="numero">
           #{jugador.number}
        </div>

      </div>
    </article>
  );
}

export default CromoJugador;