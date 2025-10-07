import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <div className="container">
        <div className="row mt-3">
          <div className="col-lg-12">
            <h2>Pagina de calculo de remuneraciones</h2>
          </div>
        </div>
        <div className='row mt-3'>
          <div className='col-lg-6'>
            <h3>Datos sueldo bruto</h3>
            <br></br>
            <label htmlFor='sueldo-bruto'>Ingrese sueldo bruto</label>
            <input type='number' id="sueldo" placeholder='Ingrese sueldo bruto'></input>
          </div>
          <div className='col-lg-6'>
            <h3>Resultados</h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
