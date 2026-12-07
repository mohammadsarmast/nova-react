import type * as React from 'react';
import type { Locale, StyledProps, InteractionEvent } from '../shared/types.js';
import type { CascadeSelectThemeColors } from '../shared/theme-types.js';
export type { CascadeSelectThemeColors } from '../shared/theme-types.js';
export { resolveCascadeSelectThemeColors, cascadeSelectColorsToCssVars } from '../shared/theme-types.js';

export interface CascadeSelectProps<T = string, Value = T> extends StyledProps {
  value?: Value | null;
  defaultValue?: Value | null;
  options?: T[];
  optionLabel?: string;
  optionValue?: string;
  optionGroupLabel?: string;
  optionGroupChildren?: string | string[];
  onChange?: (event: { value: Value; originalEvent: InteractionEvent }) => void;
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  locale?: Locale;
  colors?: Partial<CascadeSelectThemeColors>;
  itemTemplate?: (option: T, context: { level: number; group: boolean }) => React.ReactNode;
  valueTemplate?: (value: Value, label: string | null) => React.ReactNode;
  floatLabel?: boolean;
  label?: React.ReactNode;
  inputId?: string;
  name?: string;
  panelClassName?: string;
  panelStyle?: React.CSSProperties;
  breakpoint?: string;
  scrollHeight?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
}
export declare function CascadeSelect<T = string, Value = T>(props: CascadeSelectProps<T, Value>): React.JSX.Element;
export default CascadeSelect;
export interface CascadeSelectLocaleConfig { placeholder: string; emptyMessage: string; ariaLabel: string }
export declare function getCascadeSelectLocaleConfig(locale?: Locale): CascadeSelectLocaleConfig;
export declare function resolveCascadeSelectLocale(locale?: string, rtl?: boolean): Locale;
export declare function isCascadeSelectRtlLocale(locale: string): boolean;
export declare function isGroupOption(option: unknown, level: number, children?: string | string[]): boolean;
export declare function getChildOptions<T = unknown>(option: unknown, level: number, children?: string | string[]): T[];
export declare function getOptionLabelValue(option: unknown, isGroup: boolean, optionLabel?: string, optionGroupLabel?: string): string;
export declare function getOptionValue<T>(option: T, optionValue?: undefined): T;
export declare function getOptionValue<T, K extends keyof T>(option: T, optionValue: K): T[K];
export declare function findSelectedLabel(options: unknown[], value: unknown, config: Pick<CascadeSelectProps<unknown>, 'optionLabel' | 'optionValue' | 'optionGroupChildren'>): string | null;
