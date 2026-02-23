import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { SidebarProvider } from './context/SidebarContext';
import { ThemeProvider } from './context/ThemeContext';
import { RTLProvider } from './context/RTLContext';
import { CustomizerProvider } from './context/CustomizerContext';
import { UserProvider } from './context/UserContext';
import 'simplebar-react/dist/simplebar.min.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import 'leaflet/dist/leaflet.css';
import 'swiper/css';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <UserProvider>
        <CustomizerProvider>
          <SidebarProvider>
            <RTLProvider>
              <App />
            </RTLProvider>
          </SidebarProvider>
        </CustomizerProvider>
      </UserProvider>
    </ThemeProvider>
  </StrictMode >,
)
