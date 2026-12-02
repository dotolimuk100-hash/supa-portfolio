export function coverUrl(path: string) {
  if (!path.trim()) return null;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url) throw new Error('NEXT_PUBLIC_SUPABASE_URL을 설정하세요.');
  const objectPath = path.split('/').map(encodeURIComponent).join('/');
  return new URL('/storage/v1/object/public/portfolio-media/' + objectPath, url).href;
}
