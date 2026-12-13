import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import HomeGateway from './pages/HomeGateway';
import Artboard from './pages/Artboard';
import GalleryView from './pages/GalleryView';
import ProjectsPage from './pages/ProjectsPage';
import WorkPage from './pages/WorkPage';
import './index.css';

function PortfolioRoutes() {
  const navigate = useNavigate();
  const [isMono, setIsMono] = useState(false);

  return (
    <Routes>
      <Route path="/" element={<HomeGateway />} />
      <Route
        path="/portfolio"
        element={
          <Artboard
            onOpenGallery={() => navigate('/gallery')}
            isMono={isMono}
            setIsMono={setIsMono}
          />
        }
      />
      <Route path="/projects" element={<ProjectsPage />} />
      <Route path="/work" element={<WorkPage />} />
      <Route
        path="/gallery"
        element={
          <GalleryView
            initialFilter="ALL"
            onBackToCanvas={() => navigate('/portfolio')}
            isMono={isMono}
            setIsMono={setIsMono}
          />
        }
      />
      <Route
        path="/weddings"
        element={
          <GalleryView
            initialFilter="WEDDINGS"
            onBackToCanvas={() => navigate('/portfolio')}
            isMono={isMono}
            setIsMono={setIsMono}
          />
        }
      />
      <Route
        path="/portraits"
        element={
          <GalleryView
            initialFilter="PORTRAITS"
            onBackToCanvas={() => navigate('/portfolio')}
            isMono={isMono}
            setIsMono={setIsMono}
          />
        }
      />
      <Route
        path="/street"
        element={
          <GalleryView
            initialFilter="STREET"
            onBackToCanvas={() => navigate('/portfolio')}
            isMono={isMono}
            setIsMono={setIsMono}
          />
        }
      />
      <Route path="*" element={<HomeGateway />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <PortfolioRoutes />
    </BrowserRouter>
  );
}
