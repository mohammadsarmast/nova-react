import type * as React from 'react';
import type { Locale, StyledProps } from '../shared/types.js';
import type { ToastThemeColors } from '../shared/theme-types.js';
export type { ToastThemeColors } from '../shared/theme-types.js';
export { resolveToastThemeColors, toastColorsToCssVars } from '../shared/theme-types.js';

export type ToastSeverity = 'success' | 'info' | 'warn' | 'error' | 'secondary' | 'contrast';
export type ToastPosition = 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right' | 'center';
export interface ToastMessageOptions {
  id?: string;
  severity?: ToastSeverity;
  summary?: React.ReactNode;
  detail?: React.ReactNode;
  life?: number;
  sticky?: boolean;
  closable?: boolean;
  content?: React.ReactNode | ((context: { message: NormalizedToastMessage; onClose: (message: ToastMessageOptions) => void }) => React.ReactNode);
  icon?: React.ReactNode | React.ComponentType;
  className?: string;
}
export interface NormalizedToastMessage extends ToastMessageOptions {
  id: string;
  severity: ToastSeverity;
  life: number;
  sticky: boolean;
  closable: boolean;
}
export interface ToastProps extends StyledProps {
  position?: ToastPosition;
  life?: number;
  closable?: boolean;
  baseZIndex?: number;
  colors?: Partial<ToastThemeColors>;
  locale?: Locale;
  closeAriaLabel?: string;
}
export interface ToastHandle {
  show(input: ToastMessageOptions | ToastMessageOptions[]): void;
  clear(): void;
  replace(input: ToastMessageOptions | ToastMessageOptions[]): void;
  remove(messageOrId: string | ToastMessageOptions): void;
}
export declare const Toast: React.ForwardRefExoticComponent<ToastProps & React.RefAttributes<ToastHandle>>;
export default Toast;
export declare function ToastMessage(props: { message: NormalizedToastMessage; onClose: (message: ToastMessageOptions) => void; closeAriaLabel?: string }): React.JSX.Element;
export declare const SEVERITIES: ToastSeverity[];
export declare function createMessageId(): string;
export declare function normalizeMessage(message: ToastMessageOptions | null | undefined, defaults?: Pick<ToastProps, 'life' | 'closable'>): NormalizedToastMessage | null;
export declare function normalizeMessages(input?: ToastMessageOptions | ToastMessageOptions[] | null, defaults?: Pick<ToastProps, 'life' | 'closable'>): NormalizedToastMessage[];
export declare function getToastLocaleConfig(locale?: Locale): { close: string };
export declare function resolveToastLocale(locale?: string, rtl?: boolean): Locale;
export declare function isToastRtlLocale(locale: string): boolean;
