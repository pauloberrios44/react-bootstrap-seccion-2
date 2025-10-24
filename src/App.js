import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/home';
import Calculadora from './pages/calculadora';

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/calculadora' element={<Calculadora/>}></Route>
      </Routes>
    </Router>
  );
}

export default App;
