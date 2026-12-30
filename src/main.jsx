import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Unlinked original theme (kept in repo): import './index.css'
import './neobrutalism.css'
import './themes/dark-theme.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
