export const config = {
  matcher: [
    '/',
    '/((?!api/|images/|brand/|icons/|favicon\\.ico|robots\\.txt|sitemap\\.xml|llms|manifest\\.json|.*\\.(?:css|js|png|jpg|jpeg|svg|webp|ico|txt|xml|json)$).*)'
  ]
};

export default async function middleware(request) {
  const accept = (request.headers.get('accept') || '').toLowerCase();
  if (!accept.includes('text/markdown')) {
    return new Response(null, { headers: { 'x-middleware-next': '1' } });
  }
  const url = new URL(request.url);
  const mdUrl = new URL('/api/handler', url.origin);
  mdUrl.searchParams.set('__path', 'md');
  mdUrl.searchParams.set('target', url.pathname);
  const res = await fetch(mdUrl.toString(), { method: 'GET' });
  const body = await res.text();
  return new Response(body, {
    status: res.status,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Vary': 'Accept',
      'Cache-Control': 'public, max-age=300',
      'X-Content-Type-Options': 'nosniff'
    }
  });
}
