import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// This line loads the icons.
import 'bootstrap-icons/font/bootstrap-icons.css'
// This line loads my styles and theme colors.
import './index.css'
import App from './App.jsx'

// This starts the app.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)