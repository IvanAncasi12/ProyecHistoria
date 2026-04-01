import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import {
  RouterProvider,
} from "react-router-dom";
import { router } from './Routes/Routes.jsx';
import "slick-carousel/slick/slick.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './assets/main.css';
import api from './plugins/axios';

const hexToRgb = (hex) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result 
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : '6, 45, 162'; // fallback azul
};

function AppWrapper() {
  useEffect(() => {
    const updateColorVariables = async () => {
      try {
        const id = api.institucionId;
        const res = await api.get(`/institucionesPrincipal/${id}`);
        const colors = res.data?.Descripcion?.colorinstitucion?.[0];
        
        if (colors) {
          document.documentElement.style.setProperty('--color-primario', colors.color_primario);
          document.documentElement.style.setProperty('--color-secundario', colors.color_secundario);
          document.documentElement.style.setProperty('--color-terciario', colors.color_terciario);
          document.documentElement.style.setProperty('--color-primario-rgb', hexToRgb(colors.color_primario));
          document.documentElement.style.setProperty('--color-secundario-rgb', hexToRgb(colors.color_secundario));
          document.documentElement.style.setProperty('--color-terciario-rgb', hexToRgb(colors.color_terciario));
        }
      } catch (error) {
        console.warn('No se pudieron actualizar los colores - Usando fallbacks en CSS:', error.message);
      }
    };
    
    updateColorVariables();
  }, []);

  return <RouterProvider router={router} />;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppWrapper />
  </StrictMode>,
)
