import { ChromeIcon } from './ChromeIcon';

export function CodeMark({ size = 14 }: { size?: number }) {
  return (
    <span className="code-mark" aria-hidden="true">
      <ChromeIcon name="code" size={size} />
    </span>
  );
}
