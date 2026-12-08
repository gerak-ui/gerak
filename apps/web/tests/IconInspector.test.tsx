import { Dialog } from '@base-ui/react/dialog';
import { renderToStaticMarkup } from 'react-dom/server';
import { getIcon, iconNames } from 'gerak';
import { expect, it } from 'vitest';
import { IconInspectorContent } from '../src/components/ui/IconInspector';
import { formats } from '../src/data/library';

it.each(iconNames)('keeps %s states and code accessible without a detail page', (name) => {
  const html = renderToStaticMarkup(
    <Dialog.Root open>
      <IconInspectorContent
        name={name}
        audible={false}
        initialVariant="outline"
        initialSize={40}
        colors={['#123456', '#abcdef']}
      />
    </Dialog.Root>,
  );
  expect(html).toContain(`Play ${getIcon(name).name} preview`);
  for (const state of getIcon(name).states) expect(html).toContain(`>${state}</button>`);
  for (const format of formats) expect(html).toContain(`<option value="${format}"`);
  expect(html).toContain('size={40}');
  expect(html).toContain('variant=&quot;outline&quot;');
  expect(html).toContain('#123456');
  expect(html).toContain('#abcdef');
  expect(html).toContain('Copy React code');
  expect(html).toContain('href="/docs/#api"');
  expect(html).not.toContain('class="icon-props"');
});
