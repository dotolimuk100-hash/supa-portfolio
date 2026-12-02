import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { buildConfig } from 'payload';

const root = path.dirname(fileURLToPath(import.meta.url));
if (!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET) {
  throw new Error('DATABASE_URL과 PAYLOAD_SECRET을 설정하세요.');
}

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET,
  db: postgresAdapter({
    schemaName: 'portfolio_cms',
    migrationDir: path.join(root, 'migrations'),
    pool: { connectionString: process.env.DATABASE_URL, max: 2 },
  }),
  admin: { user: 'users', importMap: { baseDir: root } },
  collections: [
    { slug: 'users', auth: true, fields: [] },
    {
      slug: 'projects',
      labels: { singular: '작품', plural: '작품' },
      admin: { useAsTitle: 'title' },
      access: {
        read: () => true,
        create: ({ req }) => Boolean(req.user),
        update: ({ req }) => Boolean(req.user),
        delete: ({ req }) => Boolean(req.user),
      },
      fields: [
        { name: 'title', type: 'text', label: '작품명', required: true },
        { name: 'description', type: 'textarea', label: '작품 소개' },
        { name: 'cover', type: 'text', label: '대표 이미지 경로', admin: { description: 'portfolio-media 버킷 안의 경로. 예: covers/poster.webp' } },
        { name: 'alt', type: 'text', label: '이미지 대체 텍스트' },
      ],
    },
  ],
});
