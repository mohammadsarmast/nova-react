import type { CSSProperties, SyntheticEvent } from 'react';

export type Theme = 'light' | 'dark';
export type Locale = 'en' | 'fa' | 'ar';
export type CssVariables = CSSProperties & { [key: `--${string}`]: string | number | undefined };
/** Includes native events, React events and programmatic focus searches. */
export type InteractionEvent = SyntheticEvent | Event | { type: 'focus' } | undefined;
export interface StyledProps {
  className?: string;
  style?: CSSProperties;
  theme?: Theme;
  rtl?: boolean;
}
