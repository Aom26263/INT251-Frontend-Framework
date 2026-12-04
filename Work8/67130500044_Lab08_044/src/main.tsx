import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {BrowserRouter} from 'react-router'
// import App from './App.tsx'
// import DemoRadio from './components/DemoRadio.tsx'
// import DemoSubmit from './components/DemoSubmit.tsx'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
    <App />
    </BrowserRouter>
  </StrictMode>,
)
