import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import AlbumPage from '../pages/AlbumPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AlbumPage />
  </StrictMode>,
)
