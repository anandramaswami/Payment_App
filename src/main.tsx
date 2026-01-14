import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { LoginProvider } from './context/LoginContext.tsx'
import { TransactionProvider } from './context/TransactionContext.tsx'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <LoginProvider>
        <TransactionProvider>
          <App />
        </TransactionProvider>
      </LoginProvider>
  </StrictMode>,
)
