export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith('/api/')) {
      const origin = request.headers.get('Origin');
      if (env.ALLOWED_ORIGIN && origin && origin !== env.ALLOWED_ORIGIN) {
        return new Response(JSON.stringify({ error: 'Truy cập bị từ chối' }), {
          status: 403,
          headers: { 'Content-Type': 'application/json' }
        });
      }

      const clientKey = request.headers.get('X-Api-Key');
      if (env.SECRET_HMAC_KEY && clientKey !== env.SECRET_HMAC_KEY) {
        return new Response(JSON.stringify({ error: 'Sai khóa xác thực' }), {
          status: 401,
          headers: { 'Content-Type': 'application/json' }
        });
      }

      return new Response(JSON.stringify({ status: 'OK' }), {
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN || '*'
        }
      });
    }

    return env.ASSETS.fetch(request);
  }
};
