// PERFORMANCE OPTIMIZATION CODE FOR DONELAUNDRY.COM
// Target: 90+ PageSpeed Score, Excellent Core Web Vitals

// 1. IMAGE OPTIMIZATION
// Add to next.config.js
const nextConfig = {
  images: {
    formats: ['image/webp', 'image/avif'],
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  // Enable compression
  compress: true,
  // Optimize build
  swcMinify: true,
  // Runtime optimizations
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['@heroicons/react']
  }
}

// 2. LAZY LOADING IMPLEMENTATION
const LazyImage = ({ src, alt, className }) => (
  <Image
    src={src}
    alt={alt}
    className={className}
    loading="lazy"
    placeholder="blur"
    blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx4f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R+Rq5TmiSlctlg="
    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
  />
)

// 3. CRITICAL CSS INLINING
// Add to _document.js
import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Preload critical fonts */}
        <link
          rel="preload"
          href="/fonts/inter-var.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        
        {/* Critical CSS inline */}
        <style dangerouslySetInnerHTML={{
          __html: `
            /* Above-the-fold critical styles */
            body { font-family: Inter, system-ui, -apple-system, sans-serif; margin: 0; }
            .hero { min-height: 60vh; display: flex; align-items: center; }
            .nav { position: sticky; top: 0; z-index: 50; background: white; }
          `
        }} />
        
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.google-analytics.com" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}

// 4. JAVASCRIPT OPTIMIZATION
// Lazy load non-critical components
const LazyTestimonials = dynamic(() => import('../components/Testimonials'), {
  loading: () => <div className="animate-pulse bg-gray-200 h-64 rounded" />,
  ssr: false
})

const LazyFAQ = dynamic(() => import('../components/FAQ'), {
  loading: () => <div className="animate-pulse bg-gray-200 h-32 rounded" />,
  ssr: false
})

// 5. CORE WEB VITALS OPTIMIZATION
// Largest Contentful Paint (LCP) - Optimize hero image
const OptimizedHero = () => (
  <section className="hero">
    <Image
      src="/hero-image.webp"
      alt="Calgary Laundry Pickup and Delivery"
      width={1200}
      height={600}
      priority // Load immediately for LCP
      className="object-cover"
      sizes="100vw"
    />
  </section>
)

// First Input Delay (FID) - Minimize JavaScript execution
const OptimizedButton = ({ onClick, children }) => {
  const handleClick = useCallback((e) => {
    // Use requestIdleCallback for non-critical tasks
    requestIdleCallback(() => {
      onClick(e)
    })
  }, [onClick])
  
  return (
    <button 
      onClick={handleClick}
      className="btn-primary"
    >
      {children}
    </button>
  )
}

// Cumulative Layout Shift (CLS) - Reserve space for dynamic content
const ReservedSpace = ({ children, height = "auto" }) => (
  <div 
    style={{ minHeight: height }} 
    className="transition-all duration-200"
  >
    {children}
  </div>
)

// 6. ANALYTICS OPTIMIZATION
// Load Google Analytics efficiently
const GA_TRACKING_ID = 'G-XXXXXXXXXX'

// Delayed loading of analytics
useEffect(() => {
  const timeoutId = setTimeout(() => {
    gtag('config', GA_TRACKING_ID, {
      page_title: document.title,
      page_location: window.location.href,
    })
  }, 3000) // Load after 3 seconds
  
  return () => clearTimeout(timeoutId)
}, [])

// 7. VERCEL EDGE FUNCTIONS OPTIMIZATION
// api/edge-cache.js
export const config = {
  runtime: 'edge',
}

export default function handler(request) {
  return new Response(
    JSON.stringify({ 
      message: 'Cached at edge',
      timestamp: Date.now() 
    }),
    {
      status: 200,
      headers: {
        'content-type': 'application/json',
        'cache-control': 's-maxage=86400', // Cache for 24 hours
      },
    }
  )
}

// 8. SERVICE WORKER FOR CACHING
// public/sw.js
const CACHE_NAME = 'done-laundry-v1'
const urlsToCache = [
  '/',
  '/pricing', 
  '/how-it-works',
  '/service-areas',
  '/static/css/main.css',
  '/static/js/main.js'
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  )
})

// IMPLEMENTATION CHECKLIST:
// ✅ Add next.config.js optimizations
// ✅ Implement lazy loading for images
// ✅ Inline critical CSS
// ✅ Preload fonts and critical resources  
// ✅ Optimize JavaScript execution
// ✅ Reserve space for dynamic content
// ✅ Delay non-critical scripts
// ✅ Configure edge caching
// ✅ Add service worker for offline caching

// EXPECTED RESULTS:
// - PageSpeed Score: 90+
// - LCP: < 2.5 seconds
// - FID: < 100 milliseconds  
// - CLS: < 0.1
// - Overall Performance: Excellent