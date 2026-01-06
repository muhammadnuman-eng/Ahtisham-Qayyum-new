import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { BrowserRouter } from 'react-router-dom'

// Performance optimization: Remove StrictMode in production
const isDevelopment = import.meta.env.DEV

const AppComponent = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
)

// Performance monitoring
if (isDevelopment) {
  // Measure initial load performance
  window.addEventListener('load', () => {
    const perfData = performance.getEntriesByType('navigation')[0]
    const loadTime = perfData.loadEventEnd - perfData.fetchStart
    console.log('Page Load Time:', loadTime, 'ms')

    // Performance thresholds
    if (loadTime > 3000) {
      console.warn('⚠️ Slow load time detected! Consider optimizing images and bundles.')
    } else if (loadTime > 1000) {
      console.log('✅ Acceptable load time')
    } else {
      console.log('🚀 Fast load time!')
    }
  })
}

// Production performance monitoring
if (!isDevelopment) {
  // Basic performance monitoring
  window.addEventListener('load', () => {
    // Report basic metrics
    if ('performance' in window && 'getEntriesByType' in performance) {
      const navigation = performance.getEntriesByType('navigation')[0]

      const metrics = {
        'DNS Lookup': navigation.domainLookupEnd - navigation.domainLookupStart,
        'TCP Connect': navigation.connectEnd - navigation.connectStart,
        'Server Response': navigation.responseEnd - navigation.requestStart,
        'Page Load': navigation.loadEventEnd - navigation.fetchStart,
        'DOM Ready': navigation.domContentLoadedEventEnd - navigation.fetchStart
      }

      console.log('Performance Metrics:', metrics)

      // Performance hints
      if (metrics['Page Load'] > 3000) {
        console.warn('Performance Warning: Page load time is high. Consider image optimization.')
      }
    }
  })

  // Register service worker for caching (if available)
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      // Simple caching strategy - cache static assets
      caches.open('portfolio-v1').then(cache => {
        cache.addAll([
          '/src/assets/logo.png',
          // Add other critical assets
        ]).catch(() => {
          // Silently fail if caching is not available
        })
      })
    })
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  isDevelopment ? (
    <React.StrictMode>
      {AppComponent}
    </React.StrictMode>
  ) : (
    AppComponent
  ),
)

