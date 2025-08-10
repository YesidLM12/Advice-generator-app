import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AdviceGeneratorApp } from './AdviceGeneratorApp'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AdviceGeneratorApp />
  </StrictMode>,
)

// API = "https://api.adviceslip.com"
