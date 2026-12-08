const blocks = 'h1,h2,h3,h4,h5,h6,p,pre,ol,ul,dl,table,[data-markdown]';

export const docsCodeLanguage: Record<string, string> = {
  React: 'tsx',
  Vue: 'vue',
  Svelte: 'svelte',
  Vanilla: 'html',
  shadcn: 'sh',
};

function fence(value: string, minimum: number) {
  return '`'.repeat(
    Math.max(minimum, ...[...value.matchAll(/`+/g)].map(([run]) => run.length + 1)),
  );
}

function inline(node: Node): string {
  if (node.nodeType === 3) return (node.textContent ?? '').replace(/\s+/g, ' ');
  if (node.nodeType !== 1) return '';
  const element = node as Element;
  if (element.matches('button,svg,input,[data-markdown-ignore]')) return '';
  const text = [...node.childNodes].map(inline).join('');
  switch (element.tagName) {
    case 'A':
      return `[${text.trim()}](${element.getAttribute('href')})`;
    case 'CODE': {
      const marker = fence(text, 1);
      const padding = text.startsWith('`') || text.endsWith('`') ? ' ' : '';
      return `${marker}${padding}${text}${padding}${marker}`;
    }
    case 'STRONG':
    case 'B':
      return `**${text}**`;
    case 'EM':
    case 'I':
      return `*${text}*`;
    default:
      return text;
  }
}

function table(rows: string[][]) {
  const [head, ...body] = rows;
  return head
    ? [head, head.map(() => '---'), ...body]
        .map((row) => `| ${row.map((value) => value.replaceAll('|', '\\|')).join(' | ')} |`)
        .join('\n')
    : '';
}

function markdownBlock(element: HTMLElement) {
  const { tagName, dataset } = element;
  const text = () => inline(element).trim();
  if (/^H[1-6]$/.test(tagName)) return `${'#'.repeat(Number(tagName[1]))} ${text()}`;
  if (tagName === 'PRE' || dataset.markdown === 'code') {
    const code = element.textContent?.trimEnd() ?? '';
    const marker = fence(code, 3);
    const heading = dataset.markdownHeading ? `### ${dataset.markdownHeading}\n\n` : '';
    return `${heading}${marker}${dataset.language ?? ''}\n${code}\n${marker}`;
  }
  if (tagName === 'DL') {
    const terms = [...element.querySelectorAll('dt')];
    const descriptions = [...element.querySelectorAll('dd')];
    return table([
      ['Prop', 'Description'],
      ...terms.map((term, index) => [inline(term).trim(), inline(descriptions[index]).trim()]),
    ]);
  }
  if (tagName === 'TABLE') {
    return table(
      [...element.querySelectorAll('tr')].map((row) =>
        [...row.cells].map((cell) => inline(cell).trim()),
      ),
    );
  }
  if (tagName === 'OL' || tagName === 'UL') {
    return [...element.children]
      .map((item, index) => `${tagName === 'OL' ? `${index + 1}.` : '-'} ${inline(item).trim()}`)
      .join('\n');
  }
  if (tagName === 'A' && dataset.markdown === 'card') {
    const title = element.querySelector('strong')?.textContent?.trim();
    const summary = element.querySelector('span')?.textContent?.trim();
    return `- [${title}](${(element as HTMLAnchorElement).href})${summary ? `: ${summary}` : ''}`;
  }
  return text();
}

export function docsMarkdown(article: HTMLElement) {
  const content = [...article.querySelectorAll<HTMLElement>(blocks)]
    .filter(
      (element) =>
        !element.closest('[data-markdown-ignore]') && !element.parentElement?.closest(blocks),
    )
    .map(markdownBlock)
    .filter(Boolean);
  return content.join('\n\n') + '\n';
}
