import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import PublicationPage from '../pages/PublicationPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PublicationPage />
  </StrictMode>,
)
