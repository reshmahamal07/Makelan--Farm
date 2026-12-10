// The start of the app. You don't need to change this file today.
// It loads the café's styles and tells React to draw <App /> inside <div id="root">.

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
