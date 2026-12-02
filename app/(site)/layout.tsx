import type { ReactNode } from 'react';

export const metadata = { title: '포트폴리오', description: '디자인 작업 모음' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="ko"><body style={{ margin: 0 }}>{children}</body></html>;
}
