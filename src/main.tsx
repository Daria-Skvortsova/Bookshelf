import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource/gentium-book-plus/400.css';
import '@fontsource/gentium-book-plus/700.css';
import '@fontsource/gentium-book-plus/400-italic.css';
import '@fontsource/gentium-book-plus/700-italic.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
        <BrowserRouter>
    <App />
    </BrowserRouter>
  </StrictMode>,
)
