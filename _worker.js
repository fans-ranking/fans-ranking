// Serves Fuuka/Hana/Secret media files by decoding base64 chunks stored in media-import/.
// The GitHub connector used for site edits only writes UTF-8 text, so binary
// media is stored encoded and reassembled here at the public file URL.
const FILES = {
  '/fuuka-work1.jpg': { type: 'image/jpeg', chunks: 1 },
  '/fuuka-sample1.mp4': { type: 'video/mp4', chunks: 11 },
  '/fuuka-work2.jpg': { type: 'image/jpeg', chunks: 1 },
  '/fuuka-sample2.mp4': { type: 'video/mp4', chunks: 3 },
  '/fuuka-work3.jpg': { type: 'image/jpeg', chunks: 1 },
  '/fuuka-sample3.mp4': { type: 'video/mp4', chunks: 6 },
  '/hana-work2.jpg': { type: 'image/jpeg', chunks: 1 },
  '/hana-sample2.mp4': { type: 'video/mp4', chunks: 12 },
  '/secret-work1.jpg': { type: 'image/jpeg', chunks: 1 },
  '/secret-sample1.mp4': { type: 'video/mp4', chunks: 10 },
  '/secret-work2.jpg': { type: 'image/jpeg', chunks: 1 },
  '/secret-sample2.mp4': { type: 'video/mp4', chunks: 6 },
  '/secret-work3.jpg': { type: 'image/jpeg', chunks: 1 },
  '/secret-sample3.mp4': { type: 'video/mp4', chunks: 9 },
  '/secret-work4.jpg': { type: 'image/jpeg', chunks: 1 },
  '/secret-sample4.mp4': { type: 'video/mp4', chunks: 7 },
};

async function loadBytes(request, env, pathname, count) {
  const base = pathname.slice(1);
  let b64 = '';
  for (let i = 0; i < count; i++) {
    const suffix = String(i).padStart(2, '0');
    const url = new URL(`/media-import/${base}.b64.${suffix}`, request.url);
    const res = await env.ASSETS.fetch(new Request(url.toString()));
    if (!res.ok) return null;
    b64 += (await res.text()).replace(/\s+/g, '');
  }
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const info = FILES[url.pathname];
    if (!info) return env.ASSETS.fetch(request);
    const bytes = await loadBytes(request, env, url.pathname, info.chunks);
    if (!bytes) return new Response('Not found', { status: 404 });
    const headers = {
      'content-type': info.type,
      'cache-control': 'public, max-age=86400',
      'accept-ranges': 'bytes',
    };
    const range = request.headers.get('range');
    if (range) {
      const m = range.match(/bytes=(\d*)-(\d*)/);
      if (m) {
        let start = m[1] === '' ? 0 : parseInt(m[1], 10);
        let end = m[2] === '' ? bytes.length - 1 : parseInt(m[2], 10);
        if (m[1] === '' && m[2] !== '') {
          start = Math.max(0, bytes.length - parseInt(m[2], 10));
          end = bytes.length - 1;
        }
        end = Math.min(end, bytes.length - 1);
        if (start > end) {
          return new Response(null, {
            status: 416,
            headers: { 'content-range': `bytes */${bytes.length}` },
          });
        }
        headers['content-range'] = `bytes ${start}-${end}/${bytes.length}`;
        headers['content-length'] = String(end - start + 1);
        return new Response(bytes.slice(start, end + 1), { status: 206, headers });
      }
    }
    headers['content-length'] = String(bytes.length);
    return new Response(bytes, { status: 200, headers });
  },
};
