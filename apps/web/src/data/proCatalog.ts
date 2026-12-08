export type ProIconEntry = {
  readonly id: string;
  readonly name: string;
  readonly searchText: string;
  readonly category: 'Interface' | 'Communication' | 'Files & saving';
  readonly keywords: readonly string[];
};

export const proIcons: readonly ProIconEntry[] = [];

export function getProIcon(id: string): ProIconEntry | undefined {
  return proIcons.find((entry) => entry.id === id);
}

export function searchProIcons(_query: string): readonly ProIconEntry[] {
  return [];
}
