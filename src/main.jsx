import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/grenze-gotisch/index.css'
import '@fontsource-variable/archivo/wdth.css'
import './index.css'
import App from './App.jsx'

// Reloading any page goes back to the home page.
// Opening a shared link such as /projects/text-to-sql still works normally.
const [navigation] = performance.getEntriesByType('navigation')
if (navigation?.type === 'reload') {
  window.history.replaceState(null, '', '/')
}
window.history.scrollRestoration = 'manual'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
