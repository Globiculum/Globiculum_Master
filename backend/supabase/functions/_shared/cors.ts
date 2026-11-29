// Shared CORS utilities for Edge Functions
// Provides origin validation to restrict requests to known domains

// Allowed origins - add production domains here
const ALLOWED_ORIGINS = [
  // The live site (since 29 Nov 2026). Listed first: it is also the fallback
  // origin sent to anything not on this list.
  'https://globiculum.com',
  'https://www.globiculum.com',
  // The previous domain, kept while it still serves the site.
  'https://arnaintellignece.com',
  'https://www.arnaintellignece.com',
  'https://academi-align.app',
  'https://www.academi-align.app',
  'https://lovable.dev',
];

// Local dev origins — always allowed, regardless of how ENVIRONMENT is set on
// the deployed function. CORS only gates whether a browser can read the
// response; it isn't the auth boundary (every function still requires a
// valid Bearer token), so permitting these doesn't widen real access, and it
// stops a server-side ENVIRONMENT=production setting from silently breaking
// a local frontend that's pointed at the shared/production Supabase project.
const DEV_ORIGINS = [
  'http://localhost:5173',
  'http://localhost:3000',
  'http://localhost:8080',
  'http://localhost:8081',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:3000',
  'http://127.0.0.1:8080',
  'http://127.0.0.1:8081',
];

/**
 * Get CORS headers with origin validation
 * Returns headers that allow the request origin if it's in the allowed list
 */
export function getCorsHeaders(req: Request): Record<string, string> {
  const origin = req.headers.get('origin') || '';
  const allowedOrigins = [...ALLOWED_ORIGINS, ...DEV_ORIGINS];

  // Determine if origin should be allowed
  const isAllowed = allowedOrigins.includes(origin);
  
  return {
    'Access-Control-Allow-Origin': isAllowed ? origin : ALLOWED_ORIGINS[0],
    // Include any custom headers used by our strict API contract layer
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-api-version',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin',
  };
}

/**
 * Handle CORS preflight request
 */
export function handleCorsPreflightRequest(req: Request): Response {
  return new Response(null, { 
    status: 204,
    headers: getCorsHeaders(req) 
  });
}
