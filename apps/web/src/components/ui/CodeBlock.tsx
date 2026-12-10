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
    <code
      className={inline ? 'min-w-0 [overflow-wrap:anywhere]' : undefined}
      data-markdown={markdownLanguage ? 'code' : undefined}
      data-language={markdownLanguage}
    >
      {prompt && (
        <span className="text-muted" aria-hidden="true">
          {prompt}
        </span>
      )}
      {code}
    </code>
  );
  if (inline) {
    return (
      <div className="code-display code-display-inline flex min-w-0 items-center justify-between gap-2 rounded-[8px] border border-line bg-panel py-[5px] pr-[6px] pl-[11px] font-mono text-xs">
        {contents}
        <CopyCode text={code} label={copyLabel} />
      </div>
    );
  }
  return (
    <section
      className="code-display code-display-block min-w-0 overflow-hidden rounded-[8px] border border-line bg-panel text-xs"
      id={id}
      aria-label="Icon code"
    >
      <div className="code-display-toolbar flex flex-wrap items-center justify-between gap-2 border-b border-line bg-raised px-[10px] py-[6px]">
        {toolbar}
        <CopyCode text={code} label={copyLabel} />
      </div>
      <pre
        className="m-0 min-w-0 overflow-auto border-0 bg-panel p-[13px] font-mono text-xs leading-[1.65]"
        tabIndex={0}
        aria-label={codeLabel}
      >
        {contents}
      </pre>
    </section>
  );
}
