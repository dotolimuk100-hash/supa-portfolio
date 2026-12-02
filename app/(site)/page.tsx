import { getPayload } from 'payload';
import config from '@payload-config';
import { coverUrl } from '@/lib/media';
import './portfolio.css';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: 'projects', sort: '-createdAt', pagination: false, depth: 0, overrideAccess: false,
  });

  return <main className="portfolio">
    <h1>포트폴리오</h1>
    {docs.length === 0 && <p>등록된 작품이 없습니다.</p>}
    <section aria-label="작품 목록">{docs.map((project) => {
      const src = coverUrl(project.cover ?? '');
      return <article key={project.id}>
        {src && <img src={src} alt={project.alt ?? ''} loading="lazy" />}
        <h2>{project.title}</h2><p>{project.description}</p>
      </article>;
    })}</section>
  </main>;
}
