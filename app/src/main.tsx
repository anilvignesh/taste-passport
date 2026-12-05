import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { App } from './App';
import './tokens.css';
import './style.css';

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/t/:restaurantId/:tableId" element={<App />} />
      <Route path="*" element={<App />} />
    </Routes>
  </BrowserRouter>,
);
