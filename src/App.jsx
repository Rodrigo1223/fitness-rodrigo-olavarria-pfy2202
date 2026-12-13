import { HashRouter, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { EntrenamientosPage } from './pages/EntrenamientosPage';
import { DetalleEntrenamientoPage } from './pages/DetalleEntrenamientoPage';

export function App() {
  return (
    <HashRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<EntrenamientosPage />} />
        <Route path="/entrenamientos/:id" element={<DetalleEntrenamientoPage />} />
        <Route path="*" element={<EntrenamientosPage />} />
      </Routes>
    </HashRouter>
  );
}

export default App;