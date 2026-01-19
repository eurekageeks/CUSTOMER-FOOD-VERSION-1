import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import RestaurantMenu from './components/RestaurantMenu.tsx'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RestaurantMenu />
    <App />
  </StrictMode>,
)
