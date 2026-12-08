import { SvelteComponent } from 'svelte';
import type { GerakOptions, IconOptions, PlayOptions } from 'gerak/svelte/action';
export { gerakIcon } from 'gerak/svelte/action';
export class GerakProvider extends SvelteComponent<GerakOptions> {}
declare class Icon extends SvelteComponent<IconOptions & { class?: string; style?: string }> {
  play(value?: string | PlayOptions): void;
  stop(): void;
}
export { Icon as Bell, Icon as BellIcon };
export { Icon as Bookmark, Icon as BookmarkIcon };
export { Icon as Send, Icon as SendIcon };
export { Icon as Upload, Icon as UploadIcon };
export { Icon as Check, Icon as CheckIcon };
export { Icon as Toggle, Icon as ToggleIcon };
export { Icon as Volume, Icon as VolumeIcon };
export { Icon as Heart, Icon as HeartIcon };
export { Icon as Copy, Icon as CopyIcon };
export { Icon as Trash, Icon as TrashIcon };
export { Icon as Lock, Icon as LockIcon };
export { Icon as Search, Icon as SearchIcon };
export { Icon as Star, Icon as StarIcon };
export { Icon as Mail, Icon as MailIcon };
export { Icon as Gear, Icon as GearIcon };
export { Icon as Gift, Icon as GiftIcon };
export { Icon as Refresh, Icon as RefreshIcon };
export { Icon as Home, Icon as HomeIcon };
export { Icon as Sun, Icon as SunIcon };
export { Icon as Moon, Icon as MoonIcon };
export { Icon as Info, Icon as InfoIcon };
export { Icon as Warning, Icon as WarningIcon };
export { Icon as Help, Icon as HelpIcon };
export { Icon as Calendar, Icon as CalendarIcon };
export { Icon as User, Icon as UserIcon };
export { Icon as Download, Icon as DownloadIcon };
export { Icon as Folder, Icon as FolderIcon };
export { Icon as Edit, Icon as EditIcon };
export { Icon as Filter, Icon as FilterIcon };
export { Icon as Phone, Icon as PhoneIcon };
export { Icon as Megaphone, Icon as MegaphoneIcon };
