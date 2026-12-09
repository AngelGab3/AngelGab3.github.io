import katex from 'katex';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkRehype from 'remark-rehype';
import rehypeKatex from 'rehype-katex';
import rehypeStringify from 'rehype-stringify';

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkMath)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeKatex)
  .use(rehypeStringify, { allowDangerousHtml: true });

export async function renderMarkdown(markdown: string): Promise<string> {
  if (!markdown || !markdown.trim()) return '';
  const file = await processor.process(markdown);
  return String(file);
}

export function renderFormula(tex?: string): string {
  if (!tex || !tex.trim()) return '';
  const cleaned = tex.trim().replace(/^\$+|\$+$/g, '');
  return katex.renderToString(cleaned, {
    throwOnError: false,
    displayMode: false,
    strict: false,
  });
}

export function normalizeSlug(id: string): string {
  return id.replace(/\/index$/, '').replace(/\.md$/, '');
}

export function localizeDate(dateStr: string, lang: 'es' | 'en'): string {
  if (lang === 'es') return dateStr;
  return dateStr
    .replace(/\bPresente\b/g, 'Present')
    .replace(/\bEne\b/g, 'Jan')
    .replace(/\bMarzo\b/g, 'March')
    .replace(/\bMayo\b/g, 'May');
}

export function isActualRepoUrl(url?: string): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  // Reject bare GitHub user profile links such as https://github.com/AngelGab3
  if (/^https?:\/\/(www\.)?github\.com\/[^/?#]+\/?$/i.test(trimmed)) return false;
  return true;
}
