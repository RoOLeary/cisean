const LEGACY_HOST = 'cisean.busylittlepixels.com';
const CANONICAL_ORIGIN = 'https://ciseán.busylittlepixels.com';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.hostname === LEGACY_HOST) {
      const target = `${CANONICAL_ORIGIN}${url.pathname}${url.search}`;
      return Response.redirect(target, 301);
    }

    return env.ASSETS.fetch(request);
  },
};