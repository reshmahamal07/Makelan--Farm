import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import './style.css'
import App from './App.tsx'
import { RetryAfterError } from './api'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        if (failureCount >= 4) return false
        if (error instanceof RetryAfterError) return true
        return failureCount < 2
      },
      retryDelay: (attemptIndex, error) => {
        if (error instanceof RetryAfterError) {
          return error.retryAfterMs
        }
        return Math.min(1000 * 2 ** attemptIndex, 30000)
      },
    },
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
)
