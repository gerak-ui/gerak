import type { ReactNode } from 'react';
import { CopyCode } from './Controls';

export function CodeBlock({
  code,
  copyLabel,
  inline = false,
  prompt,
  toolbar,
  codeLabel,
  markdownLanguage,
  id,
}: {
  code: string;
  copyLabel: string;
  inline?: boolean;
  prompt?: string;
  toolbar?: ReactNode;
  codeLabel?: string;
  markdownLanguage?: string;
  id?: string;
}) {
  const contents = (
    <code data-markdown={markdownLanguage ? 'code' : undefined} data-language={markdownLanguage}>
      {prompt && <span aria-hidden="true">{prompt}</span>}
      {code}
    </code>
  );
  if (inline) {
    return (
      <div className="code-display code-display-inline">
        {contents}
        <CopyCode text={code} label={copyLabel} />
      </div>
    );
  }
  return (
    <section className="code-display code-display-block" id={id} aria-label="Icon code">
      <div className="code-display-toolbar">
        {toolbar}
        <CopyCode text={code} label={copyLabel} />
      </div>
      <pre tabIndex={0} aria-label={codeLabel}>
        {contents}
      </pre>
    </section>
  );
}
