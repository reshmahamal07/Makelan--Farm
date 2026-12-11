import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import './index.css'
import App from './App.tsx'

// Set up the cache, staleTime, and retry logic for 429 errors
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000, // 1 minute
      retry: (failureCount, error: any) => {
        return error?.status === 429 && failureCount < 3;
      },
      retryDelay: (attempt, error: any) => {
        return error?.retryAfter ? error.retryAfter * 1000 : Math.min(1000 * 2 ** attempt, 30_000);
      },
    },
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
      <ReactQueryDevtools />
    </QueryClientProvider>
  </StrictMode>,
)