import { expect, it } from 'vitest';
import { commandSearch } from '../src/utils/commandSearch';

it('finds icons by meaning and opens their canonical library page', () => {
  expect(commandSearch('Paper Plane', 'library').flatMap((group) => group.results)).toEqual([
    { icon: 'send', label: 'Send', group: 'Communication', href: '/library/#send' },
  ]);
});

it('matches guides by more than one term and handles empty results', () => {
  expect(commandSearch('motion volume', 'docs').flatMap((group) => group.results)).toEqual([
    { icon: 'check', label: 'Sound & Motion', group: 'Guide', href: '/docs/#sound' },
  ]);
  expect(commandSearch('zxy987', 'docs')).toEqual([]);
});

it.each([
  ['install npm', 'install'],
  ['motion triggers', 'sound'],
  ['volume', 'sound'],
  ['colors duotone', 'styles'],
  ['shadcn copy', 'shadcn'],
  ['custom rig', 'custom'],
])('finds the guide for %s', (query, guide) => {
  for (const context of ['docs', 'library'] as const) {
    const guides = commandSearch(query, context).find((group) => group.label === 'Guides');
    expect(guides?.results.map((result) => result.href)).toEqual([`/docs/#${guide}`]);
  }
});

it('puts guides first in docs and icons first in the library', () => {
  expect(commandSearch('', 'docs').map((group) => group.label)).toEqual(['Guides', 'Icons']);
  expect(commandSearch('', 'library').map((group) => group.label)).toEqual(['Icons', 'Guides']);
  expect(commandSearch('Paper Plane', 'docs').map((group) => group.label)).toEqual(['Icons']);
});
