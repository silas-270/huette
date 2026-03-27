"use client"

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'

export default function Providers({ children }: { children: React.ReactNode }) {
  // We initialize the client inside useState so it only gets created once per user session
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        // These defaults are great for static apps talking to external APIs
        refetchOnWindowFocus: false, // Prevents spamming your Railway backend
        retry: 1, // Only retry failed requests once
        staleTime: 1000 * 60 * 5, // Consider data fresh for 5 minutes
      },
    },
  }))

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  )
}