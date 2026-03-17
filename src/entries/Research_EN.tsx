import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import ResearchENPage from '../pages/ResearchENPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ResearchENPage />
  </StrictMode>,
)
