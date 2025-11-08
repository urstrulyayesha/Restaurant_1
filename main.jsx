import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './main.jsx'
import './index.css'

// Get the root DOM element
const rootElement = document.getElementById('root')

// Create a root and render the App inside StrictMode
createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
)
