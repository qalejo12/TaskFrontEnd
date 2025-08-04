import { Route, Routes } from 'react-router-dom';
import './App.css';
import Tareas from './Pages/Tareas';
import Login from './Pages/Login';

function App() {
  return (
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/tareas" element={<Tareas />} />
      </Routes>
  );
}

export default App;
