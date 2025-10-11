import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import Informacion from './components/Informacion';
import Calculo from './components/Calculo';

function App() {
  return (
    <div className="">
      <div className="container">
        <Navbar/>
        <Informacion/>
        <Calculo/>
      </div>
    </div>
  );
}

export default App;
