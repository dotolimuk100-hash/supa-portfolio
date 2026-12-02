import { createReader } from '@keystatic/core/reader';
import config from '@/keystatic.config';
import { coverUrl } from '@/lib/media';
import './portfolio.css';

const reader = createReader(process.cwd(), config);

export default async function Home() {
  const projects = await reader.collections.projects.all();
  return <main className="portfolio">
    <h1>포트폴리오</h1>
    {projects.length === 0 && <p>등록된 작품이 없습니다.</p>}
    <section aria-label="작품 목록">{projects.map(({ slug, entry }) => {
      const src = coverUrl(entry.cover);
      return <article key={slug}>
        {src && <img src={src} alt={entry.alt} loading="lazy" />}
        <h2>{entry.title}</h2><p>{entry.description}</p>
      </article>;
    })}</section>
  </main>;
}
