import { collection, config, fields } from '@keystatic/core';

const repo = process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO;
const [owner, name] = (repo ?? '').split('/');
if (repo && (!owner || !name || repo.split('/').length !== 2)) {
  throw new Error('NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO must be owner/repository');
}

export const editorEnabled = Boolean(repo) || process.env.NODE_ENV === 'development';

export default config({
  storage: repo ? { kind: 'github', repo: { owner, name } } : { kind: 'local' },
  collections: {
    projects: collection({
      label: '작품', slugField: 'title', path: 'content/projects/*',
      format: { data: 'json' },
      schema: {
        title: fields.slug({ name: { label: '작품명' } }),
        description: fields.text({ label: '작품 소개', multiline: true }),
        cover: fields.text({ label: '대표 이미지', description: 'portfolio-media 버킷 안의 파일 경로를 입력하세요. 예: covers/poster.webp' }),
        alt: fields.text({ label: '이미지 대체 텍스트' }),
      },
    }),
  },
});
