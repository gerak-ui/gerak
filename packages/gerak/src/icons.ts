import { bell } from './icons/bell';
import { bookmark } from './icons/bookmark';
import { send } from './icons/send';
import { upload } from './icons/upload';
import { check } from './icons/check';
import { toggle } from './icons/toggle';
import { heart } from './icons/heart';
import { copy } from './icons/copy';
import { trash } from './icons/trash';
import { lock } from './icons/lock';
import { search } from './icons/search';
import { star } from './icons/star';
import { mail } from './icons/mail';
import { volume } from './icons/volume';
import { gear } from './icons/gear';
import { gift } from './icons/gift';
import { refresh } from './icons/refresh';
import { home } from './icons/home';
import { sun } from './icons/sun';
import { moon } from './icons/moon';
import { info } from './icons/info';
import { warning } from './icons/warning';
import { error } from './icons/error';
import { help } from './icons/help';
import { calendar } from './icons/calendar';
import { user } from './icons/user';
import { download } from './icons/download';
import { folder } from './icons/folder';
import { edit } from './icons/edit';
import { filter } from './icons/filter';
import { menu } from './icons/menu';
import { chat } from './icons/chat';
import { close, plus } from './icons/plus';
import { playPause } from './icons/play-pause';
import { record } from './icons/record';
import { skipNext } from './icons/skip-next';
import { minus } from './icons/minus';
import { moreHorizontal } from './icons/more-horizontal';
import { clockTick } from './icons/clock-tick';
import { video } from './icons/video';
import { zap } from './icons/zap';
import { phone } from './icons/phone';
import { megaphone } from './icons/megaphone';
import { link } from './icons/link';
import { share } from './icons/share';
import { file } from './icons/file';
import { thumbsUp } from './icons/thumbs-up';
import { pin } from './icons/pin';
import { flag } from './icons/flag';
import { externalLink } from './icons/external-link';
import { list } from './icons/list';
import { arrowRight } from './icons/arrow-right';
import { arrowLeft } from './icons/arrow-left';
import { arrowUp } from './icons/arrow-up';
import { arrowDown } from './icons/arrow-down';
import { moreVertical } from './icons/more-vertical';
import { logIn } from './icons/log-in';
import { logOut } from './icons/log-out';
import { undo } from './icons/undo';
import { redo } from './icons/redo';
import { zoomIn } from './icons/zoom-in';
import { zoomOut } from './icons/zoom-out';
import { grip } from './icons/grip';
import { loader } from './icons/loader';
import { chevronDown } from './icons/chevron-down';
import { sort } from './icons/sort';
import { layoutGrid } from './icons/layout-grid';
import { sidebar } from './icons/sidebar';
import { chevronUp } from './icons/chevron-up';
import { chevronLeft } from './icons/chevron-left';
import { chevronRight } from './icons/chevron-right';
import { brackets } from './icons/brackets';
import { diamond } from './icons/diamond';
import { briefcase } from './icons/briefcase';
import { infinity } from './icons/infinity';
import { compassRose } from './icons/compass-rose';
import { slidersBars } from './icons/sliders-bars';
import { maximize } from './icons/maximize';
import { minimize } from './icons/minimize';
import { power } from './icons/power';
import { messagePlus } from './icons/message-plus';
import { bellOff } from './icons/bell-off';
import { folderCheck } from './icons/folder-check';
import { printer } from './icons/printer';
import { music } from './icons/music';
import { slidersV } from './icons/sliders-v';
import { layoutRows } from './icons/layout-rows';
import { layoutCols } from './icons/layout-cols';
import { cornerUp } from './icons/corner-up';
import { rotateCw } from './icons/rotate-cw';
import { rotateCcw } from './icons/rotate-ccw';
import { phoneOff } from './icons/phone-off';
import { mailCheck } from './icons/mail-check';
import { atSign } from './icons/at-sign';
import { fileMinus } from './icons/file-minus';
import { folderMinus } from './icons/folder-minus';
import { hardDisk } from './icons/hard-disk';
import { playCircle } from './icons/play-circle';
import type { Icon } from './icon';
export {
  colorTokens,
  iconStyles,
  restingStyle,
  type Cue,
  type Icon,
  type IconStyle,
  type Timbre,
} from './icon';
export const icons = {
  bell,
  bookmark,
  send,
  upload,
  check,
  toggle,
  heart,
  copy,
  trash,
  sort,
  sidebar,
  'layout-grid': layoutGrid,
  lock,
  search,
  star,
  mail,
  volume,
  gear,
  gift,
  refresh,
  home,
  sun,
  moon,
  info,
  error,
  warning,
  help,
  calendar,
  user,
  download,
  folder,
  edit,
  filter,
  menu,
  chat,
  plus,
  close,
  'play-pause': playPause,
  record,
  'skip-next': skipNext,
  minus,
  'more-horizontal': moreHorizontal,
  'clock-tick': clockTick,
  video,
  zap,
  phone,
  megaphone,
  link,
  share,
  file,
  'thumbs-up': thumbsUp,
  pin,
  flag,
  'external-link': externalLink,
  list,
  'arrow-right': arrowRight,
  'arrow-left': arrowLeft,
  'arrow-up': arrowUp,
  'arrow-down': arrowDown,
  'more-vertical': moreVertical,
  'log-in': logIn,
  'log-out': logOut,
  undo,
  redo,
  'zoom-in': zoomIn,
  'zoom-out': zoomOut,
  grip,
  loader,
  'chevron-down': chevronDown,
  'chevron-up': chevronUp,
  'chevron-left': chevronLeft,
  'chevron-right': chevronRight,
  brackets,
  diamond,
  briefcase,
  infinity,
  'compass-rose': compassRose,
  'sliders-bars': slidersBars,
  maximize,
  minimize,
  power,
  'message-plus': messagePlus,
  'bell-off': bellOff,
  'folder-check': folderCheck,
  printer,
  music,
  'sliders-v': slidersV,
  'layout-rows': layoutRows,
  'layout-cols': layoutCols,
  'corner-up': cornerUp,
  'rotate-cw': rotateCw,
  'rotate-ccw': rotateCcw,
  'phone-off': phoneOff,
  'mail-check': mailCheck,
  'at-sign': atSign,
  'file-minus': fileMinus,
  'folder-minus': folderMinus,
  'hard-disk': hardDisk,
  'play-circle': playCircle,
};
export type IconName = keyof typeof icons;
export const iconNames = Object.keys(icons) as IconName[];
export const getIcon = (name: IconName): Icon => icons[name];
