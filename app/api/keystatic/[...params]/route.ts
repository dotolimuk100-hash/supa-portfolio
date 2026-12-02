import { makeRouteHandler } from '@keystatic/next/route-handler';
import config, { editorEnabled } from '@/keystatic.config';

const unavailable = () => new Response(null, { status: 404 });
export const { GET, POST } = editorEnabled
  ? makeRouteHandler({ config })
  : { GET: unavailable, POST: unavailable };
