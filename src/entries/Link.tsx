import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import LinkPage from '../pages/LinkPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LinkPage />
  </StrictMode>,
)
