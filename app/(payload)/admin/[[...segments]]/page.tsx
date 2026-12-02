import { RootPage, generatePageMetadata } from '@payloadcms/next/views';
import config from '@payload-config';
import { importMap } from '../importMap.js';

type Props = {
  params: Promise<{ segments: string[] }>;
  searchParams: Promise<Record<string, string | string[]>>;
};

export function generateMetadata(props: Props) {
  return generatePageMetadata({ ...props, config });
}

export default function Page(props: Props) {
  return RootPage({ ...props, config, importMap });
}
