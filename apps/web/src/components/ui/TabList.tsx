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
    <Tabs.List className={`segments ${className}`} aria-label={label} activateOnFocus>
      {values.map((value) => (
        <Tabs.Tab key={value} value={value}>
          {value}
        </Tabs.Tab>
      ))}
      {children}
    </Tabs.List>
  );
}
