import {
  computed,
  defineComponent,
  h,
  inject,
  onBeforeUnmount,
  provide,
  ref,
  watch,
  type InjectionKey,
  type PropType,
  type Ref,
} from 'vue';
import { resolveOptions, type GerakOptions, type Trigger } from '../config';
import type { Icon, IconStyle } from '../icon';
import {
  cancelAudio,
  iconAttributes,
  playIcon,
  prepareIcon,
  stopIcon,
  type PlayOptions,
} from '../runtime';
import bell from '../icons/bell';
import bookmark from '../icons/bookmark';
import send from '../icons/send';
import upload from '../icons/upload';
import check from '../icons/check';
import toggle from '../icons/toggle';
import volume from '../icons/volume';
import heart from '../icons/heart';
import copy from '../icons/copy';
import trash from '../icons/trash';
import lock from '../icons/lock';
import search from '../icons/search';
import star from '../icons/star';
import mail from '../icons/mail';
import gear from '../icons/gear';
import gift from '../icons/gift';
import refresh from '../icons/refresh';
import home from '../icons/home';
import sun from '../icons/sun';
import moon from '../icons/moon';
import info from '../icons/info';
import warning from '../icons/warning';
import error from '../icons/error';
import help from '../icons/help';
import calendar from '../icons/calendar';
import user from '../icons/user';
import download from '../icons/download';
import folder from '../icons/folder';
import edit from '../icons/edit';
import filter from '../icons/filter';
import menu from '../icons/menu';
import chat from '../icons/chat';
import plus from '../icons/plus';
import close from '../icons/plus';
import playPause from '../icons/play-pause';
import record from '../icons/record';
import skipNext from '../icons/skip-next';
import minus from '../icons/minus';
import moreHorizontal from '../icons/more-horizontal';
import clockTick from '../icons/clock-tick';
import video from '../icons/video';
import zap from '../icons/zap';
import phone from '../icons/phone';
import megaphone from '../icons/megaphone';
import link from '../icons/link';
import share from '../icons/share';
import file from '../icons/file';
import thumbsUp from '../icons/thumbs-up';
import pin from '../icons/pin';
import flag from '../icons/flag';
import externalLink from '../icons/external-link';
import list from '../icons/list';
import arrowRight from '../icons/arrow-right';
import arrowLeft from '../icons/arrow-left';
import arrowUp from '../icons/arrow-up';
import arrowDown from '../icons/arrow-down';
import moreVertical from '../icons/more-vertical';
import logIn from '../icons/log-in';
import logOut from '../icons/log-out';
import undo from '../icons/undo';
import redo from '../icons/redo';
import zoomIn from '../icons/zoom-in';
import zoomOut from '../icons/zoom-out';
import grip from '../icons/grip';
import loader from '../icons/loader';
import chevronDown from '../icons/chevron-down';
import sort from '../icons/sort';
import layoutGrid from '../icons/layout-grid';
import sidebar from '../icons/sidebar';
import chevronUp from '../icons/chevron-up';
import chevronLeft from '../icons/chevron-left';
import chevronRight from '../icons/chevron-right';
import brackets from '../icons/brackets';
import diamond from '../icons/diamond';
import briefcase from '../icons/briefcase';
import infinity from '../icons/infinity';
import compassRose from '../icons/compass-rose';
import slidersBars from '../icons/sliders-bars';
import maximize from '../icons/maximize';
import minimize from '../icons/minimize';
import power from '../icons/power';
import messagePlus from '../icons/message-plus';
import bellOff from '../icons/bell-off';
import folderCheck from '../icons/folder-check';
import printer from '../icons/printer';
import music from '../icons/music';
import slidersV from '../icons/sliders-v';
import layoutRows from '../icons/layout-rows';
import layoutCols from '../icons/layout-cols';
import cornerUp from '../icons/corner-up';
import rotateCw from '../icons/rotate-cw';
import rotateCcw from '../icons/rotate-ccw';
import phoneOff from '../icons/phone-off';
import mailCheck from '../icons/mail-check';
import atSign from '../icons/at-sign';
import fileMinus from '../icons/file-minus';
import folderMinus from '../icons/folder-minus';
import hardDisk from '../icons/hard-disk';
import playCircle from '../icons/play-circle';
import checkCircle from '../icons/check-circle';
import xCircle from '../icons/x-circle';
import plusCircle from '../icons/plus-circle';
import minusCircle from '../icons/minus-circle';
import alertCircle from '../icons/alert-circle';
import helpCircle from '../icons/help-circle';
import infoCircle from '../icons/info-circle';
import chevronUpDown from '../icons/chevron-up-down';
import chevronsRight from '../icons/chevrons-right';
import chevronsLeft from '../icons/chevrons-left';
import arrowUpRight from '../icons/arrow-up-right';
import arrowDownLeft from '../icons/arrow-down-left';
import eyeOpen from '../icons/eye-open';
import slidersH from '../icons/sliders-h';
import grid2x2 from '../icons/grid-2x2';
import chatDots from '../icons/chat-dots';
import envelopeOpen from '../icons/envelope-open';
import phoneIn from '../icons/phone-in';
import phoneOut from '../icons/phone-out';
import share2 from '../icons/share-2';
import send2 from '../icons/send-2';
import fileCopy from '../icons/file-copy';
import fileUp from '../icons/file-up';
import fileDown from '../icons/file-down';
import folderUp from '../icons/folder-up';
import folderDown from '../icons/folder-down';
import pauseCircle from '../icons/pause-circle';
import stopCircle from '../icons/stop-circle';
import skipPrev from '../icons/skip-prev';
import volume2 from '../icons/volume-2';
import eyeClosed from '../icons/eye-closed';
import lockUnlocked from '../icons/lock-unlocked';
import bellDot from '../icons/bell-dot';
import bookmarkPlus from '../icons/bookmark-plus';
import calendarPlus from '../icons/calendar-plus';
import checkDouble from '../icons/check-double';
import clockAlarm from '../icons/clock-alarm';
import cloudOff from '../icons/cloud-off';
import compass2 from '../icons/compass-2';
import copyCheck from '../icons/copy-check';
import downloadCloud from '../icons/download-cloud';
import folderHeart from '../icons/folder-heart';
import heartCrack from '../icons/heart-crack';
import layers2 from '../icons/layers-2';
import link2 from '../icons/link-2';
import mapPin2 from '../icons/map-pin-2';
import messageSquare from '../icons/message-square';
import moonStar from '../icons/moon-star';
import panelBottom from '../icons/panel-bottom';
import shieldPlus from '../icons/shield-plus';
import sparkles2 from '../icons/sparkles-2';

const scope: InjectionKey<Ref<GerakOptions>> = Symbol('gerak');
const props = {
  sound: { type: Boolean, default: undefined },
  volume: Number,
  variant: String as PropType<IconStyle>,
  trigger: String as PropType<Trigger>,
  soundBaseUrl: String,
};
export const GerakProvider = defineComponent({
  name: 'GerakProvider',
  props,
  setup(props, { slots }) {
    const parent = inject(scope, ref({}));
    provide(
      scope,
      computed(() => resolveOptions(parent.value, props)),
    );
    return () => slots.default?.();
  },
});

function vueIcon(icon: Icon) {
  return defineComponent({
    name: `${icon.name}Icon`,
    inheritAttrs: false,
    props: {
      ...props,
      state: String,
      size: Number,
      label: String,
      primaryColor: String,
      accentColor: String,
    },
    setup(props, { attrs, expose }) {
      const node = ref<SVGSVGElement>();
      const parent = inject(scope, ref({}));
      const options = computed(() => ({ ...props, ...resolveOptions(parent.value, props) }));
      const play = (value?: string | PlayOptions) => {
        if (node.value) playIcon(node.value, icon, options.value, value);
      };
      const stop = () => {
        if (node.value) stopIcon(node.value);
      };
      expose({ play, stop });
      onBeforeUnmount(stop);
      watch(
        () => [options.value.sound, options.value.volume, options.value.soundBaseUrl],
        () => {
          if (node.value) cancelAudio(node.value);
          prepareIcon(icon, options.value);
        },
        { immediate: true },
      );
      watch(() => options.value.variant, stop);
      watch(
        () => props.state,
        (state) => {
          if (options.value.trigger !== 'manual') play({ state: state ?? icon.states[0] });
        },
        { flush: 'post' },
      );
      return () => {
        const { style, ...attributes } = iconAttributes(icon, options.value);
        return h('svg', {
          ...attributes,
          ...attrs,
          style: [style, attrs.style],
          ref: node,
          innerHTML: icon.art(options.value.variant),
          onClick: [
            (e: MouseEvent) => {
              if (!e.defaultPrevented && options.value.trigger === 'click') play({ gesture: true });
            },
            attrs.onClick,
          ],
          onPointerenter: [
            (e: PointerEvent) => {
              if (e.pointerType !== 'touch' && options.value.trigger === 'hover')
                play({ sound: false });
            },
            attrs.onPointerenter,
          ],
        });
      };
    },
  });
}

export const Bell = /* @__PURE__ */ vueIcon(bell);
export const Bookmark = /* @__PURE__ */ vueIcon(bookmark);
export const Send = /* @__PURE__ */ vueIcon(send);
export const Upload = /* @__PURE__ */ vueIcon(upload);
export const Check = /* @__PURE__ */ vueIcon(check);
export const Toggle = /* @__PURE__ */ vueIcon(toggle);
export const Volume = /* @__PURE__ */ vueIcon(volume);
export const Heart = /* @__PURE__ */ vueIcon(heart);
export const Copy = /* @__PURE__ */ vueIcon(copy);
export const Trash = /* @__PURE__ */ vueIcon(trash);
export const Lock = /* @__PURE__ */ vueIcon(lock);
export const Search = /* @__PURE__ */ vueIcon(search);
export const Star = /* @__PURE__ */ vueIcon(star);
export const Mail = /* @__PURE__ */ vueIcon(mail);
export const Gear = /* @__PURE__ */ vueIcon(gear);
export const Gift = /* @__PURE__ */ vueIcon(gift);
export const Refresh = /* @__PURE__ */ vueIcon(refresh);
export const Home = /* @__PURE__ */ vueIcon(home);
export const Sun = /* @__PURE__ */ vueIcon(sun);
export const Moon = /* @__PURE__ */ vueIcon(moon);
export const Info = /* @__PURE__ */ vueIcon(info);
export const Warning = /* @__PURE__ */ vueIcon(warning);
export const Error = /* @__PURE__ */ vueIcon(error);
export const Help = /* @__PURE__ */ vueIcon(help);
export const Calendar = /* @__PURE__ */ vueIcon(calendar);
export const User = /* @__PURE__ */ vueIcon(user);
export const Download = /* @__PURE__ */ vueIcon(download);
export const Folder = /* @__PURE__ */ vueIcon(folder);
export const Edit = /* @__PURE__ */ vueIcon(edit);
export const Filter = /* @__PURE__ */ vueIcon(filter);
export const Menu = /* @__PURE__ */ vueIcon(menu);
export const Chat = /* @__PURE__ */ vueIcon(chat);
export const Plus = /* @__PURE__ */ vueIcon(plus);
export const Close = /* @__PURE__ */ vueIcon(close);
export const PlayPause = /* @__PURE__ */ vueIcon(playPause);
export const Record = /* @__PURE__ */ vueIcon(record);
export const SkipNext = /* @__PURE__ */ vueIcon(skipNext);
export const Minus = /* @__PURE__ */ vueIcon(minus);
export const MoreHorizontal = /* @__PURE__ */ vueIcon(moreHorizontal);
export const ClockTick = /* @__PURE__ */ vueIcon(clockTick);
export const Video = /* @__PURE__ */ vueIcon(video);
export const Zap = /* @__PURE__ */ vueIcon(zap);
export const Phone = /* @__PURE */ vueIcon(phone);
export const Megaphone = /* @__PURE__ */ vueIcon(megaphone);
export const Link = /* @__PURE__ */ vueIcon(link);
export const Share = /* @__PURE__ */ vueIcon(share);
export const File = /* @__PURE__ */ vueIcon(file);
export const ThumbsUp = /* @__PURE__ */ vueIcon(thumbsUp);
export const Pin = /* @__PURE__ */ vueIcon(pin);
export const Flag = /* @__PURE__ */ vueIcon(flag);
export const ExternalLink = /* @__PURE__ */ vueIcon(externalLink);
export const List = /* @__PURE__ */ vueIcon(list);
export const ArrowRight = /* @__PURE__ */ vueIcon(arrowRight);
export const ArrowLeft = /* @__PURE__ */ vueIcon(arrowLeft);
export const ArrowUp = /* @__PURE__ */ vueIcon(arrowUp);
export const ArrowDown = /* @__PURE__ */ vueIcon(arrowDown);
export const MoreVertical = /* @__PURE__ */ vueIcon(moreVertical);
export const LogIn = /* @__PURE__ */ vueIcon(logIn);
export const LogOut = /* @__PURE__ */ vueIcon(logOut);
export const Undo = /* @__PURE__ */ vueIcon(undo);
export const Redo = /* @__PURE__ */ vueIcon(redo);
export const ZoomIn = /* @__PURE__ */ vueIcon(zoomIn);
export const ZoomOut = /* @__PURE__ */ vueIcon(zoomOut);
export const Grip = /* @__PURE__ */ vueIcon(grip);
export const Loader = /* @__PURE__ */ vueIcon(loader);
export const ChevronDown = /* @__PURE__ */ vueIcon(chevronDown);
export const Sort = /* @__PURE__ */ vueIcon(sort);
export const LayoutGrid = /* @__PURE__ */ vueIcon(layoutGrid);
export const Sidebar = /* @__PURE__ */ vueIcon(sidebar);
export const ChevronUp = /* @__PURE__ */ vueIcon(chevronUp);
export const ChevronLeft = /* @__PURE__ */ vueIcon(chevronLeft);
export const ChevronRight = /* @__PURE__ */ vueIcon(chevronRight);
export const Brackets = /* @__PURE__ */ vueIcon(brackets);
export const Diamond = /* @__PURE__ */ vueIcon(diamond);
export const Briefcase = /* @__PURE__ */ vueIcon(briefcase);
export const Infinity = /* @__PURE__ */ vueIcon(infinity);
export const CompassRose = /* @__PURE__ */ vueIcon(compassRose);
export const SlidersBars = /* @__PURE__ */ vueIcon(slidersBars);
export const Maximize = /* @__PURE__ */ vueIcon(maximize);
export const Minimize = /* @__PURE__ */ vueIcon(minimize);
export const Power = /* @__PURE__ */ vueIcon(power);
export const MessagePlus = /* @__PURE__ */ vueIcon(messagePlus);
export const BellOff = /* @__PURE__ */ vueIcon(bellOff);
export const FolderCheck = /* @__PURE__ */ vueIcon(folderCheck);
export const Printer = /* @__PURE__ */ vueIcon(printer);
export const Music = /* @__PURE__ */ vueIcon(music);
export const SlidersV = /* @__PURE__ */ vueIcon(slidersV);
export const LayoutRows = /* @__PURE__ */ vueIcon(layoutRows);
export const LayoutCols = /* @__PURE__ */ vueIcon(layoutCols);
export const CornerUp = /* @__PURE__ */ vueIcon(cornerUp);
export const RotateCw = /* @__PURE__ */ vueIcon(rotateCw);
export const RotateCcw = /* @__PURE__ */ vueIcon(rotateCcw);
export const PhoneOff = /* @__PURE__ */ vueIcon(phoneOff);
export const MailCheck = /* @__PURE__ */ vueIcon(mailCheck);
export const AtSign = /* @__PURE__ */ vueIcon(atSign);
export const FileMinus = /* @__PURE__ */ vueIcon(fileMinus);
export const FolderMinus = /* @__PURE__ */ vueIcon(folderMinus);
export const HardDisk = /* @__PURE__ */ vueIcon(hardDisk);
export const PlayCircle = /* @__PURE__ */ vueIcon(playCircle);
export const CheckCircle = /* @__PURE__ */ vueIcon(checkCircle);
export const XCircle = /* @__PURE__ */ vueIcon(xCircle);
export const PlusCircle = /* @__PURE__ */ vueIcon(plusCircle);
export const MinusCircle = /* @__PURE__ */ vueIcon(minusCircle);
export const AlertCircle = /* @__PURE__ */ vueIcon(alertCircle);
export const HelpCircle = /* @__PURE__ */ vueIcon(helpCircle);
export const InfoCircle = /* @__PURE__ */ vueIcon(infoCircle);
export const ChevronUpDown = /* @__PURE__ */ vueIcon(chevronUpDown);
export const ChevronsRight = /* @__PURE__ */ vueIcon(chevronsRight);
export const ChevronsLeft = /* @__PURE__ */ vueIcon(chevronsLeft);
export const ArrowUpRight = /* @__PURE__ */ vueIcon(arrowUpRight);
export const ArrowDownLeft = /* @__PURE__ */ vueIcon(arrowDownLeft);
export const EyeOpen = /* @__PURE__ */ vueIcon(eyeOpen);
export const SlidersH = /* @__PURE__ */ vueIcon(slidersH);
export const Grid2x2 = /* @__PURE__ */ vueIcon(grid2x2);
export const ChatDots = /* @__PURE__ */ vueIcon(chatDots);
export const EnvelopeOpen = /* @__PURE__ */ vueIcon(envelopeOpen);
export const PhoneIn = /* @__PURE__ */ vueIcon(phoneIn);
export const PhoneOut = /* @__PURE__ */ vueIcon(phoneOut);
export const Share2 = /* @__PURE__ */ vueIcon(share2);
export const Send2 = /* @__PURE__ */ vueIcon(send2);
export const FileCopy = /* @__PURE__ */ vueIcon(fileCopy);
export const FileUp = /* @__PURE__ */ vueIcon(fileUp);
export const FileDown = /* @__PURE__ */ vueIcon(fileDown);
export const FolderUp = /* @__PURE__ */ vueIcon(folderUp);
export const FolderDown = /* @__PURE__ */ vueIcon(folderDown);
export const PauseCircle = /* @__PURE__ */ vueIcon(pauseCircle);
export const StopCircle = /* @__PURE__ */ vueIcon(stopCircle);
export const SkipPrev = /* @__PURE__ */ vueIcon(skipPrev);
export const Volume2 = /* @__PURE__ */ vueIcon(volume2);
export const EyeClosed = /* @__PURE__ */ vueIcon(eyeClosed);
export const LockUnlocked = /* @__PURE__ */ vueIcon(lockUnlocked);
export const BellDot = /* @__PURE__ */ vueIcon(bellDot);
export const BookmarkPlus = /* @__PURE__ */ vueIcon(bookmarkPlus);
export const CalendarPlus = /* @__PURE__ */ vueIcon(calendarPlus);
export const CheckDouble = /* @__PURE__ */ vueIcon(checkDouble);
export const ClockAlarm = /* @__PURE__ */ vueIcon(clockAlarm);
export const CloudOff = /* @__PURE__ */ vueIcon(cloudOff);
export const Compass2 = /* @__PURE__ */ vueIcon(compass2);
export const CopyCheck = /* @__PURE__ */ vueIcon(copyCheck);
export const DownloadCloud = /* @__PURE__ */ vueIcon(downloadCloud);
export const FolderHeart = /* @__PURE__ */ vueIcon(folderHeart);
export const HeartCrack = /* @__PURE__ */ vueIcon(heartCrack);
export const Layers2 = /* @__PURE__ */ vueIcon(layers2);
export const Link2 = /* @__PURE__ */ vueIcon(link2);
export const MapPin2 = /* @__PURE__ */ vueIcon(mapPin2);
export const MessageSquare = /* @__PURE__ */ vueIcon(messageSquare);
export const MoonStar = /* @__PURE__ */ vueIcon(moonStar);
export const PanelBottom = /* @__PURE__ */ vueIcon(panelBottom);
export const ShieldPlus = /* @__PURE__ */ vueIcon(shieldPlus);
export const Sparkles2 = /* @__PURE__ */ vueIcon(sparkles2);
export {
  Bell as BellIcon,
  Bookmark as BookmarkIcon,
  Send as SendIcon,
  Upload as UploadIcon,
  Check as CheckIcon,
  Toggle as ToggleIcon,
  Volume as VolumeIcon,
  Heart as HeartIcon,
  Copy as CopyIcon,
  Trash as TrashIcon,
  Lock as LockIcon,
  Search as SearchIcon,
  Star as StarIcon,
  Mail as MailIcon,
  Gear as GearIcon,
  Gift as GiftIcon,
  Refresh as RefreshIcon,
  Home as HomeIcon,
  Sun as SunIcon,
  Moon as MoonIcon,
  Info as InfoIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  Help as HelpIcon,
  Calendar as CalendarIcon,
  User as UserIcon,
  Download as DownloadIcon,
  Folder as FolderIcon,
  Edit as EditIcon,
  Filter as FilterIcon,
  Menu as MenuIcon,
  Chat as ChatIcon,
  Plus as PlusIcon,
  Close as CloseIcon,
  PlayPause as PlayPauseIcon,
  Record as RecordIcon,
  SkipNext as SkipNextIcon,
  Minus as MinusIcon,
  MoreHorizontal as MoreHorizontalIcon,
  ClockTick as ClockTickIcon,
  Video as VideoIcon,
  Zap as ZapIcon,
  Megaphone as MegaphoneIcon,
  Link as LinkIcon,
  Share as ShareIcon,
  File as FileIcon,
  ThumbsUp as ThumbsUpIcon,
  Pin as PinIcon,
  Flag as FlagIcon,
  ExternalLink as ExternalLinkIcon,
  List as ListIcon,
  ArrowRight as ArrowRightIcon,
  ArrowLeft as ArrowLeftIcon,
  ArrowUp as ArrowUpIcon,
  ArrowDown as ArrowDownIcon,
  MoreVertical as MoreVerticalIcon,
  LogIn as LogInIcon,
  LogOut as LogOutIcon,
  Undo as UndoIcon,
  Redo as RedoIcon,
  ZoomIn as ZoomInIcon,
  ZoomOut as ZoomOutIcon,
  Grip as GripIcon,
  Loader as LoaderIcon,
  ChevronDown as ChevronDownIcon,
  Sort as SortIcon,
  LayoutGrid as LayoutGridIcon,
  Sidebar as SidebarIcon,
  ChevronUp as ChevronUpIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  Brackets as BracketsIcon,
  Diamond as DiamondIcon,
  Briefcase as BriefcaseIcon,
  Infinity as InfinityIcon,
  CompassRose as CompassRoseIcon,
  SlidersBars as SlidersBarsIcon,
  Maximize as MaximizeIcon,
  Minimize as MinimizeIcon,
  Power as PowerIcon,
  MessagePlus as MessagePlusIcon,
  BellOff as BellOffIcon,
  FolderCheck as FolderCheckIcon,
  Printer as PrinterIcon,
  Music as MusicIcon,
  SlidersV as SlidersVIcon,
  LayoutRows as LayoutRowsIcon,
  LayoutCols as LayoutColsIcon,
  CornerUp as CornerUpIcon,
  RotateCw as RotateCwIcon,
  RotateCcw as RotateCcwIcon,
  PhoneOff as PhoneOffIcon,
  MailCheck as MailCheckIcon,
  AtSign as AtSignIcon,
  FileMinus as FileMinusIcon,
  FolderMinus as FolderMinusIcon,
  HardDisk as HardDiskIcon,
  PlayCircle as PlayCircleIcon,
  CheckCircle as CheckCircleIcon,
  XCircle as XCircleIcon,
  PlusCircle as PlusCircleIcon,
  MinusCircle as MinusCircleIcon,
  AlertCircle as AlertCircleIcon,
  HelpCircle as HelpCircleIcon,
  InfoCircle as InfoCircleIcon,
  ChevronUpDown as ChevronUpDownIcon,
  ChevronsRight as ChevronsRightIcon,
  ChevronsLeft as ChevronsLeftIcon,
  ArrowUpRight as ArrowUpRightIcon,
  ArrowDownLeft as ArrowDownLeftIcon,
  EyeOpen as EyeOpenIcon,
  SlidersH as SlidersHIcon,
  Grid2x2 as Grid2x2Icon,
  ChatDots as ChatDotsIcon,
  EnvelopeOpen as EnvelopeOpenIcon,
  PhoneIn as PhoneInIcon,
  PhoneOut as PhoneOutIcon,
  Share2 as Share2Icon,
  Send2 as Send2Icon,
  FileCopy as FileCopyIcon,
  FileUp as FileUpIcon,
  FileDown as FileDownIcon,
  FolderUp as FolderUpIcon,
  FolderDown as FolderDownIcon,
  PauseCircle as PauseCircleIcon,
  StopCircle as StopCircleIcon,
  SkipPrev as SkipPrevIcon,
  Volume2 as Volume2Icon,
  EyeClosed as EyeClosedIcon,
  LockUnlocked as LockUnlockedIcon,
  BellDot as BellDotIcon,
  BookmarkPlus as BookmarkPlusIcon,
  CalendarPlus as CalendarPlusIcon,
  CheckDouble as CheckDoubleIcon,
  ClockAlarm as ClockAlarmIcon,
  CloudOff as CloudOffIcon,
  Compass2 as Compass2Icon,
  CopyCheck as CopyCheckIcon,
  DownloadCloud as DownloadCloudIcon,
  FolderHeart as FolderHeartIcon,
  HeartCrack as HeartCrackIcon,
  Layers2 as Layers2Icon,
  Link2 as Link2Icon,
  MapPin2 as MapPin2Icon,
  MessageSquare as MessageSquareIcon,
  MoonStar as MoonStarIcon,
  PanelBottom as PanelBottomIcon,
  ShieldPlus as ShieldPlusIcon,
  Sparkles2 as Sparkles2Icon,
};
