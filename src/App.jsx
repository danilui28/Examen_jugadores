import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar.jsx';
import ListaJugadores from './components/JugadorList.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';

function App() {
  const [totalJugadores, setTotalJugadores] = useState(0);

  return (
    <div className="app">
      <Navbar totalJugadores={totalJugadores} />
      <Header />
      <ListaJugadores onTotalJugadores={setTotalJugadores} />
      <Footer />
    </div>
  );
}

export default App
