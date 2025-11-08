import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element not found')
}

console.log('Mounting React app...')

try {
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
  console.log('React app mounted successfully')
} catch (error) {
  console.error('Error mounting React app:', error)
  rootElement.innerHTML = `
    <div style="padding: 20px; color: red; font-family: monospace;">
      <h1>Ошибка загрузки приложения</h1>
      <pre>${error instanceof Error ? error.message : String(error)}</pre>
      <p>Проверьте консоль браузера для подробностей.</p>
    </div>
  `
}
