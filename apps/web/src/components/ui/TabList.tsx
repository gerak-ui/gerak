import { Tabs } from '@base-ui/react/tabs';
import type { ReactNode } from 'react';

export function TabList({
  label,
  values,
  className = '',
  children,
}: {
  label: string;
  values: readonly string[];
  className?: string;
  children?: ReactNode;
}) {
  return (
    <Tabs.List
      className={`segments inline-flex w-fit flex-wrap items-center gap-[2px] rounded-[7px] bg-soft p-[2px] ${className}`.trim()}
      aria-label={label}
      activateOnFocus
    >
      {values.map((value) => (
        <Tabs.Tab
          key={value}
          value={value}
          className="min-h-[27px] whitespace-nowrap rounded-[5px] border border-transparent px-[9px] py-[3px] text-xs font-[540] text-muted hover:text-ink data-[active]:border-line data-[active]:bg-raised data-[active]:text-ink"
        >
          {value}
        </Tabs.Tab>
      ))}
      {children}
    </Tabs.List>
  );
}
