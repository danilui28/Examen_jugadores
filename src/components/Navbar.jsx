import './Navbar.css'

function Navbar({ totalJugadores }) {
  return (
    <nav className="navbar">
      <h1 className="logo">FIFACUP</h1>

      <div className="contador">
        Cantidad de jugadores:
        <span>{totalJugadores}</span>
      </div>
    </nav>
  );
}

export default Navbar;