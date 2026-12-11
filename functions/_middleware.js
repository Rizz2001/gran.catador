export async function onRequest(context) {
    const response = await context.next();
    const newResponse = new Response(response.body, response);
    newResponse.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive, nosnippet, noimageindex');
    newResponse.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
    return newResponse;
}
