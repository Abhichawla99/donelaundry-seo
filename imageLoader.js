/**
 * Custom image loader for optimized image delivery
 * Supports WebP/AVIF conversion and responsive sizing
 */

const imageLoader = ({ src, width, quality = 85 }) => {
  // Handle external URLs
  if (src.startsWith('http')) {
    return src;
  }

  // Remove leading slash if present
  const normalizedSrc = src.startsWith('/') ? src.slice(1) : src;
  
  // Build optimized image URL
  const params = new URLSearchParams();
  params.set('url', normalizedSrc);
  params.set('w', width.toString());
  params.set('q', quality.toString());
  
  // Use Vercel's image optimization service
  if (process.env.NODE_ENV === 'production') {
    return `/_next/image?${params.toString()}`;
  }
  
  // Development fallback
  return `/_next/image?${params.toString()}`;
};

export default imageLoader;