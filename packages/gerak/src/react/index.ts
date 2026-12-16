'use client';

import { createElement, forwardRef } from 'react';
import { GerakProvider, IconView, reactIcon, type GerakIconProps } from '../ReactIcon';
import { getIcon, type IconName } from '../icons';
import type { GerakHandle } from '../runtime';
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

export { GerakProvider, IconView, reactIcon, type GerakIconProps, type GerakHandle };
export const Bell = /* @__PURE__ */ reactIcon(bell);
export const Bookmark = /* @__PURE__ */ reactIcon(bookmark);
export const Send = /* @__PURE__ */ reactIcon(send);
export const Upload = /* @__PURE__ */ reactIcon(upload);
export const Check = /* @__PURE__ */ reactIcon(check);
export const Toggle = /* @__PURE__ */ reactIcon(toggle);
export const Volume = /* @__PURE__ */ reactIcon(volume);
export const Heart = /* @__PURE__ */ reactIcon(heart);
export const Copy = /* @__PURE__ */ reactIcon(copy);
export const Trash = /* @__PURE__ */ reactIcon(trash);
export const Lock = /* @__PURE__ */ reactIcon(lock);
export const Search = /* @__PURE__ */ reactIcon(search);
export const Star = /* @__PURE__ */ reactIcon(star);
export const Mail = /* @__PURE__ */ reactIcon(mail);
export const Gear = /* @__PURE__ */ reactIcon(gear);
export const Gift = /* @__PURE__ */ reactIcon(gift);
export const Refresh = /* @__PURE__ */ reactIcon(refresh);
export const Home = /* @__PURE__ */ reactIcon(home);
export const Sun = /* @__PURE__ */ reactIcon(sun);
export const Moon = /* @__PURE__ */ reactIcon(moon);
export const Info = /* @__PURE__ */ reactIcon(info);
export const Warning = /* @__PURE__ */ reactIcon(warning);
export const Error = /* @__PURE__ */ reactIcon(error);
export const Help = /* @__PURE__ */ reactIcon(help);
export const Calendar = /* @__PURE__ */ reactIcon(calendar);
export const User = /* @__PURE__ */ reactIcon(user);
export const Download = /* @__PURE__ */ reactIcon(download);
export const Folder = /* @__PURE__ */ reactIcon(folder);
export const Edit = /* @__PURE__ */ reactIcon(edit);
export const Filter = /* @__PURE__ */ reactIcon(filter);
export const Menu = /* @__PURE__ */ reactIcon(menu);
export const Chat = /* @__PURE__ */ reactIcon(chat);
export const Plus = /* @__PURE__ */ reactIcon(plus);
export const Close = /* @__PURE__ */ reactIcon(close);
export const PlayPause = /* @__PURE__ */ reactIcon(playPause);
export const Record = /* @__PURE__ */ reactIcon(record);
export const SkipNext = /* @__PURE__ */ reactIcon(skipNext);
export const Minus = /* @__PURE__ */ reactIcon(minus);
export const MoreHorizontal = /* @__PURE__ */ reactIcon(moreHorizontal);
export const ClockTick = /* @__PURE__ */ reactIcon(clockTick);
export const Video = /* @__PURE__ */ reactIcon(video);
export const Zap = /* @__PURE__ */ reactIcon(zap);
export const Phone = /* @__PURE__ */ reactIcon(phone);
export const Megaphone = /* @__PURE__ */ reactIcon(megaphone);
export const Link = /* @__PURE__ */ reactIcon(link);
export const Share = /* @__PURE__ */ reactIcon(share);
export const File = /* @__PURE__ */ reactIcon(file);
export const ThumbsUp = /* @__PURE__ */ reactIcon(thumbsUp);
export const Pin = /* @__PURE__ */ reactIcon(pin);
export const Flag = /* @__PURE__ */ reactIcon(flag);
export const ExternalLink = /* @__PURE__ */ reactIcon(externalLink);
export const List = /* @__PURE__ */ reactIcon(list);
export const ArrowRight = /* @__PURE__ */ reactIcon(arrowRight);
export const ArrowLeft = /* @__PURE__ */ reactIcon(arrowLeft);
export const ArrowUp = /* @__PURE__ */ reactIcon(arrowUp);
export const ArrowDown = /* @__PURE__ */ reactIcon(arrowDown);
export const MoreVertical = /* @__PURE__ */ reactIcon(moreVertical);
export const LogIn = /* @__PURE__ */ reactIcon(logIn);
export const LogOut = /* @__PURE__ */ reactIcon(logOut);
export const Undo = /* @__PURE__ */ reactIcon(undo);
export const Redo = /* @__PURE__ */ reactIcon(redo);
export const ZoomIn = /* @__PURE__ */ reactIcon(zoomIn);
export const ZoomOut = /* @__PURE__ */ reactIcon(zoomOut);
export const Grip = /* @__PURE__ */ reactIcon(grip);
export const Loader = /* @__PURE__ */ reactIcon(loader);
export const ChevronDown = /* @__PURE__ */ reactIcon(chevronDown);
export const Sort = /* @__PURE__ */ reactIcon(sort);
export const LayoutGrid = /* @__PURE__ */ reactIcon(layoutGrid);
export const Sidebar = /* @__PURE__ */ reactIcon(sidebar);
export const ChevronUp = /* @__PURE__ */ reactIcon(chevronUp);
export const ChevronLeft = /* @__PURE__ */ reactIcon(chevronLeft);
export const ChevronRight = /* @__PURE__ */ reactIcon(chevronRight);
export const Brackets = /* @__PURE__ */ reactIcon(brackets);
export const Diamond = /* @__PURE__ */ reactIcon(diamond);
export const Briefcase = /* @__PURE__ */ reactIcon(briefcase);
export const Infinity = /* @__PURE__ */ reactIcon(infinity);
export const CompassRose = /* @__PURE__ */ reactIcon(compassRose);
export const SlidersBars = /* @__PURE__ */ reactIcon(slidersBars);
export const Maximize = /* @__PURE__ */ reactIcon(maximize);
export const Minimize = /* @__PURE__ */ reactIcon(minimize);
export const Power = /* @__PURE__ */ reactIcon(power);
export const MessagePlus = /* @__PURE__ */ reactIcon(messagePlus);
export const BellOff = /* @__PURE__ */ reactIcon(bellOff);
export const FolderCheck = /* @__PURE__ */ reactIcon(folderCheck);
export const Printer = /* @__PURE__ */ reactIcon(printer);
export const Music = /* @__PURE__ */ reactIcon(music);
export const SlidersV = /* @__PURE__ */ reactIcon(slidersV);
export const LayoutRows = /* @__PURE__ */ reactIcon(layoutRows);
export const LayoutCols = /* @__PURE__ */ reactIcon(layoutCols);
export const CornerUp = /* @__PURE__ */ reactIcon(cornerUp);
export const RotateCw = /* @__PURE__ */ reactIcon(rotateCw);
export const RotateCcw = /* @__PURE__ */ reactIcon(rotateCcw);
export const PhoneOff = /* @__PURE__ */ reactIcon(phoneOff);
export const MailCheck = /* @__PURE__ */ reactIcon(mailCheck);
export const AtSign = /* @__PURE__ */ reactIcon(atSign);
export const FileMinus = /* @__PURE__ */ reactIcon(fileMinus);
export const FolderMinus = /* @__PURE__ */ reactIcon(folderMinus);
export const HardDisk = /* @__PURE__ */ reactIcon(hardDisk);
export const PlayCircle = /* @__PURE__ */ reactIcon(playCircle);
export const CheckCircle = /* @__PURE__ */ reactIcon(checkCircle);
export const XCircle = /* @__PURE__ */ reactIcon(xCircle);
export const PlusCircle = /* @__PURE__ */ reactIcon(plusCircle);
export const MinusCircle = /* @__PURE__ */ reactIcon(minusCircle);
export const AlertCircle = /* @__PURE__ */ reactIcon(alertCircle);
export const HelpCircle = /* @__PURE__ */ reactIcon(helpCircle);
export const InfoCircle = /* @__PURE__ */ reactIcon(infoCircle);
export const ChevronUpDown = /* @__PURE__ */ reactIcon(chevronUpDown);
export const ChevronsRight = /* @__PURE__ */ reactIcon(chevronsRight);
export const ChevronsLeft = /* @__PURE__ */ reactIcon(chevronsLeft);
export const ArrowUpRight = /* @__PURE__ */ reactIcon(arrowUpRight);
export const ArrowDownLeft = /* @__PURE__ */ reactIcon(arrowDownLeft);
export const EyeOpen = /* @__PURE__ */ reactIcon(eyeOpen);
export const SlidersH = /* @__PURE__ */ reactIcon(slidersH);
export const Grid2x2 = /* @__PURE__ */ reactIcon(grid2x2);
export const ChatDots = /* @__PURE__ */ reactIcon(chatDots);
export const EnvelopeOpen = /* @__PURE__ */ reactIcon(envelopeOpen);
export const PhoneIn = /* @__PURE__ */ reactIcon(phoneIn);
export const PhoneOut = /* @__PURE__ */ reactIcon(phoneOut);
export const Share2 = /* @__PURE__ */ reactIcon(share2);
export const Send2 = /* @__PURE__ */ reactIcon(send2);
export const FileCopy = /* @__PURE__ */ reactIcon(fileCopy);
export const FileUp = /* @__PURE__ */ reactIcon(fileUp);
export const FileDown = /* @__PURE__ */ reactIcon(fileDown);
export const FolderUp = /* @__PURE__ */ reactIcon(folderUp);
export const FolderDown = /* @__PURE__ */ reactIcon(folderDown);
export const PauseCircle = /* @__PURE__ */ reactIcon(pauseCircle);
export const StopCircle = /* @__PURE__ */ reactIcon(stopCircle);
export const SkipPrev = /* @__PURE__ */ reactIcon(skipPrev);
export const Volume2 = /* @__PURE__ */ reactIcon(volume2);
export const EyeClosed = /* @__PURE__ */ reactIcon(eyeClosed);
export const LockUnlocked = /* @__PURE__ */ reactIcon(lockUnlocked);
export const BellDot = /* @__PURE__ */ reactIcon(bellDot);
export const BookmarkPlus = /* @__PURE__ */ reactIcon(bookmarkPlus);
export const CalendarPlus = /* @__PURE__ */ reactIcon(calendarPlus);
export const CheckDouble = /* @__PURE__ */ reactIcon(checkDouble);
export const ClockAlarm = /* @__PURE__ */ reactIcon(clockAlarm);
export const CloudOff = /* @__PURE__ */ reactIcon(cloudOff);
export const Compass2 = /* @__PURE__ */ reactIcon(compass2);
export const CopyCheck = /* @__PURE__ */ reactIcon(copyCheck);
export const DownloadCloud = /* @__PURE__ */ reactIcon(downloadCloud);
export const FolderHeart = /* @__PURE__ */ reactIcon(folderHeart);
export const HeartCrack = /* @__PURE__ */ reactIcon(heartCrack);
export const Layers2 = /* @__PURE__ */ reactIcon(layers2);
export const Link2 = /* @__PURE__ */ reactIcon(link2);
export const MapPin2 = /* @__PURE__ */ reactIcon(mapPin2);
export const MessageSquare = /* @__PURE__ */ reactIcon(messageSquare);
export const MoonStar = /* @__PURE__ */ reactIcon(moonStar);
export const PanelBottom = /* @__PURE__ */ reactIcon(panelBottom);
export const ShieldPlus = /* @__PURE__ */ reactIcon(shieldPlus);
export const Sparkles2 = /* @__PURE__ */ reactIcon(sparkles2);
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
  Phone as PhoneIcon,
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
export const GerakIcon = /* @__PURE__ */ forwardRef<
  GerakHandle,
  GerakIconProps & { name: IconName }
>(function GerakIcon({ name, ...props }, ref) {
  return createElement(IconView, { ...props, icon: getIcon(name), ref });
});
