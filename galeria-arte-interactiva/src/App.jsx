import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import ArtView from './pages/ArtView';

const App = () => { 
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} /> 
      
      <Route path="/home" element={<Home />} />
      
      <Route path="/art/:id" element={<ArtView />} />
      
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  );
};

export default App;