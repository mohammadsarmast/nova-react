import type * as React from 'react';
import type { StyledProps, InteractionEvent } from '../shared/types.js';
export type { AutoCompleteThemeColors } from '../shared/theme-types.js';
import type { AutoCompleteThemeColors } from '../shared/theme-types.js';
export { resolveAutoCompleteThemeColors, autoCompleteColorsToCssVars } from '../shared/theme-types.js';

export interface AutoCompleteSearchEvent {
  query: string;
  originalEvent: InteractionEvent;
  signal: AbortSignal;
}
export interface AutoCompleteErrorEvent {
  error: unknown;
  query: string;
  originalEvent: InteractionEvent;
}
export type AutoCompleteValue<T, Multiple extends boolean = false, Custom extends boolean = false> =
  Multiple extends true ? Array<T | (Custom extends true ? string : never)> : T | (Custom extends true ? string : never) | null;
export interface AutoCompleteProps<T = string, Multiple extends boolean = false, Custom extends boolean = false> extends StyledProps {
  value?: AutoCompleteValue<T, Multiple, Custom>;
  defaultValue?: AutoCompleteValue<T, Multiple, Custom>;
  options?: T[];
  suggestions?: T[];
  completeMethod?: (event: AutoCompleteSearchEvent) => T[] | void | Promise<T[] | void>;
  onError?: (event: AutoCompleteErrorEvent) => void;
  onChange?: (event: { value: AutoCompleteValue<T, Multiple, Custom>; originalEvent: InteractionEvent }) => void;
  onSelect?: (event: { value: T | (Custom extends true ? string : never); originalEvent: InteractionEvent }) => void;
  onShow?: () => void;
  onHide?: () => void;
  onClear?: () => void;
  onInputChange?: (query: string) => void;
  field?: Extract<keyof T, string>;
  multiple?: Multiple;
  selectionLimit?: number;
  forceSelection?: boolean;
  allowCustomValue?: Custom;
  dropdown?: boolean;
  dropdownMode?: 'blank' | 'current';
  dropdownIcon?: React.ReactNode;
  optionGroupLabel?: string;
  optionGroupChildren?: string;
  itemTemplate?: (option: T, index: number) => React.ReactNode;
  selectedItemTemplate?: (option: T | (Custom extends true ? string : never)) => React.ReactNode;
  optionGroupTemplate?: (group: unknown) => React.ReactNode;
  panelHeaderTemplate?: () => React.ReactNode;
  panelFooterTemplate?: () => React.ReactNode;
  emptyMessage?: React.ReactNode;
  loadingMessage?: React.ReactNode;
  virtualScrollerOptions?: { itemSize?: number };
  highlightMatches?: boolean;
  filter?: boolean;
  filterFunction?: (option: T, query: string, field?: string) => boolean;
  matchMode?: 'contains' | 'startsWith' | 'equals';
  optionDisabledField?: string;
  creatableMessage?: string;
  delay?: number;
  minLength?: number;
  maxSuggestions?: number;
  showClear?: boolean;
  loading?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  readOnly?: boolean;
  size?: 'sm' | 'md' | 'lg';
  colors?: Partial<AutoCompleteThemeColors>;
  label?: React.ReactNode;
  helperText?: React.ReactNode;
  errorMessage?: React.ReactNode;
  floatLabel?: boolean;
  placeholder?: string;
  inputId?: string;
  name?: string;
  inputClassName?: string;
  panelClassName?: string;
  inputStyle?: React.CSSProperties;
  panelStyle?: React.CSSProperties;
  inputRef?: React.Ref<HTMLInputElement>;
  autoFocus?: boolean;
  autoHighlight?: boolean;
  selectOnBlur?: boolean;
  hideOnSelect?: boolean;
  appendTo?: 'self' | 'body';
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
}
export declare function AutoComplete<T = string, Multiple extends boolean = false, Custom extends boolean = false>(props: AutoCompleteProps<T, Multiple, Custom>): React.JSX.Element;
export default AutoComplete;
