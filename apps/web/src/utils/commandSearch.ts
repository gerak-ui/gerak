import { getIcon, type IconName } from 'gerak-ui';
import { iconHref } from '@/utils/routes';
import { guideEntries } from '@/data/guideCatalog';
import { iconCategories, searchIcons } from '@/data/library';

export type CommandSearchContext = 'docs' | 'library';

type CommandResult = { icon: IconName; label: string; group: string; href: string };
type CommandGroup = { label: string; results: CommandResult[] };

export function commandSearch(query: string, context: CommandSearchContext): CommandGroup[] {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const icons = {
    label: 'Icons',
    results: searchIcons(query).map((icon) => ({
      icon,
      label: getIcon(icon).name,
      group: iconCategories[icon],
      href: iconHref(icon),
    })),
  };
  const guides = {
    label: 'Guides',
    results: guideEntries
      .filter(([, guide]) => {
        const text = [guide.title, guide.summary, ...guide.keywords].join(' ').toLowerCase();
        return words.every((word) => text.includes(word));
      })
      .map(([id, guide]) => ({
        icon: guide.icon,
        label: guide.title,
        group: 'Guide',
        href: `/docs/#${id}`,
      })),
  };
  return (context === 'docs' ? [guides, icons] : [icons, guides]).filter(
    (group) => group.results.length > 0,
  );
}
