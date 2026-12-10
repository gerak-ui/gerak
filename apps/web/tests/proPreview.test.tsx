import { readFileSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Dialog } from '@base-ui/react/dialog';
import { ProInspectorContent } from '../src/components/ui/IconInspector';
import { soundUrl } from '../../../packages/gerak/src/config';
import { ProIconTile } from '../src/components/ui/ProIconTile';
import { getProIcon, proIcons, searchProIcons } from '../src/data/proCatalog';

describe('Pro icon locked preview UI', () => {
  it('shows a distinct flattened image per locked icon without style controls, code, or sound', () => {
    const previews = new Set<string>();
    for (const entry of proIcons) {
      expect(getProIcon(entry.id)).toBe(entry);
      expect(searchProIcons(entry.id)).toContain(entry);
      expect(soundUrl(entry.id)).toBeUndefined();
      const src = `/pro-previews/${entry.id}.webp`;
      const image = readFileSync(new URL(`../public${src}`, import.meta.url));
      expect(image.toString('ascii', 0, 4)).toBe('RIFF');
      expect(image.toString('ascii', 8, 12)).toBe('WEBP');
      previews.add(image.toString('base64'));
      const tileMarkup = renderToStaticMarkup(<ProIconTile entry={entry} size={32} />);
      expect(tileMarkup).toContain(`<img src="${src}"`);
      expect(tileMarkup).toContain('PRO');
      expect(tileMarkup).toContain(`/library/#pro/${entry.id}`);
      expect(tileMarkup).toContain(`View ${entry.name} Pro preview`);
      expect(tileMarkup).toContain(`data-inspector-key="pro/${entry.id}"`);

      const detailMarkup = renderToStaticMarkup(
        <Dialog.Root open>
          <ProInspectorContent entry={entry} />
        </Dialog.Root>,
      );
      expect(detailMarkup).toContain(entry.name);
      expect(detailMarkup).toContain(`<img src="${src}"`);
      expect(detailMarkup).toContain('>$19<');
      expect(detailMarkup).toContain('>$29<');
      expect(detailMarkup).toContain('disabled=""');
      expect(detailMarkup).toContain('Checkout coming soon');
      expect(detailMarkup).not.toContain('Use key');
      expect(detailMarkup).not.toContain('aria-label="Icon state"');
      expect(detailMarkup).not.toContain('Copy React code');
      expect(detailMarkup).not.toContain('Code format');
      expect(detailMarkup).not.toContain('Icon style');
      expect(detailMarkup).not.toContain('type="color"');
    }
    expect(previews.size).toBe(proIcons.length);
  });
});
