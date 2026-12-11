// The start of the app: styles, the router, and <App /> inside <div id="root">.

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import './style.css'
import App from './App.tsx'

// STEP 1: The cache and settings for TanStack Query.
const queryClient = new QueryClient()

// HashRouter: the route lives after the # (…/#/order), so reloading works on GitHub Pages.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <HashRouter>
        <App />
      </HashRouter>
      <ReactQueryDevtools />
    </QueryClientProvider>
  </StrictMode>,
)