import { notFound } from 'next/navigation';
import { editorEnabled } from '@/keystatic.config';
import Editor from './keystatic';

export default function EditorLayout() {
  if (!editorEnabled) notFound();
  return <Editor />;
}
