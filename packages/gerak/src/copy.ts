import { colorTokens, getIcon, type IconName, type IconStyle } from './icons';
import { softTint } from './icon';

type ExportOptions = {
  name: IconName;
  state: string;
  size: number;
  primaryColor: string;
  accentColor?: string;
  surfaceColor?: string;
  variant?: IconStyle;
};
const escape = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

export function staticSvg({
  name,
  state,
  size,
  primaryColor,
  accentColor,
  surfaceColor = 'Canvas',
  variant = 'duotone',
}: ExportOptions) {
  const icon = getIcon(name);
  const pose = icon.rest?.[state] ?? {};
  const art = icon
    .art(variant)
    .replaceAll(colorTokens.accent, () =>
      escape(accentColor ?? `color-mix(in srgb,${primaryColor} 38%,${surfaceColor})`),
    )
    .replaceAll(colorTokens.tint, () => escape(accentColor ?? softTint(primaryColor, surfaceColor)))
    .replaceAll(colorTokens.surface, () => escape(surfaceColor))
    .replaceAll(colorTokens.primary, () => escape(primaryColor))
    .replace(
      /<g data-rig-layer="([^"]+)" style="transform-box:view-box;transform-origin:([\d.]+)px ([\d.]+)px;transform:[^;]+;opacity:var\(--gerak-[\w-]+-opacity,([\d.]+)\)">/g,
      (_, id: string, ox: string, oy: string, defaultOpacity: string) => {
        const {
          x = 0,
          y = 0,
          rotate = 0,
          sx = 1,
          sy = 1,
          opacity = Number(defaultOpacity),
        } = pose[id] ?? {};
        const local =
          rotate || sx !== 1 || sy !== 1
            ? ` translate(${ox} ${oy}) rotate(${rotate}) scale(${sx} ${sy}) translate(${-ox} ${-oy})`
            : '';
        const transform = x || y || local ? ` transform="translate(${x} ${y})${local}"` : '';
        return `<g${transform}${opacity === 1 ? '' : ` opacity="${opacity}"`}>`;
      },
    );
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" role="img" aria-label="${icon.name}">${art}</svg>`;
}

export function reactSnippet({
  name,
  state,
  size,
  primaryColor,
  accentColor,
  variant = 'duotone',
}: ExportOptions) {
  const component = name
    .split('-')
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join('');
  return [
    `import { ${component} } from "gerak-ui/react";`,
    '',
    `export function ${component}Example() {`,
    `  return <${component} state=${JSON.stringify(state)} size={${size}} primaryColor=${JSON.stringify(primaryColor)}` +
      (accentColor ? ` accentColor=${JSON.stringify(accentColor)}` : '') +
      (variant !== 'duotone' ? ` variant=${JSON.stringify(variant)}` : '') +
      ' />;',
    '}',
  ].join('\n');
}
