import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import MemberPage from '../pages/MemberPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MemberPage />
  </StrictMode>,
)
