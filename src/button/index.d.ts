import type * as React from 'react';
import type { Theme } from '../shared/types.js';

export type ButtonSeverity = 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'danger' | 'neutral';
export type ButtonVariant = 'solid' | 'outlined' | 'soft' | 'text' | 'link' | 'gradient';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type TooltipPosition = 'top' | 'right' | 'bottom' | 'left';
interface ButtonOptions {
  label?: React.ReactNode;
  variant?: ButtonVariant;
  severity?: ButtonSeverity;
  size?: ButtonSize;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  iconPos?: 'left' | 'right';
  iconOnly?: boolean;
  loading?: boolean;
  loadingText?: React.ReactNode;
  raised?: boolean;
  rounded?: boolean;
  fullWidth?: boolean;
  active?: boolean;
  badge?: string | number | false;
  badgeSeverity?: ButtonSeverity;
  badgeClassName?: string;
  ripple?: boolean;
  color?: string;
  theme?: Theme;
  rtl?: boolean;
  tooltip?: React.ReactNode;
  tooltipPosition?: TooltipPosition;
  contentClassName?: string;
}
export type ButtonProps = ButtonOptions & React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };
export type ButtonLinkProps = ButtonOptions & React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; disabled?: boolean };
export declare function Button(props: ButtonProps & React.RefAttributes<HTMLButtonElement>): React.JSX.Element;
export declare function Button(props: ButtonLinkProps & React.RefAttributes<HTMLAnchorElement>): React.JSX.Element;
export default Button;

export interface ButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  attached?: boolean;
  vertical?: boolean;
  fullWidth?: boolean;
  rtl?: boolean;
}
export declare function ButtonGroup(props: ButtonGroupProps): React.JSX.Element;
export interface ToggleButtonProps extends Omit<ButtonProps, 'onChange'> {
  pressed?: boolean;
  defaultPressed?: boolean;
  onChange?: (event: { pressed: boolean; originalEvent: React.MouseEvent<HTMLButtonElement> }) => void;
}
export declare const ToggleButton: React.ForwardRefExoticComponent<ToggleButtonProps & React.RefAttributes<HTMLButtonElement>>;
export interface SplitButtonItem {
  label?: React.ReactNode;
  icon?: React.ReactNode;
  disabled?: boolean;
  separator?: boolean;
  command?: (event: SplitButtonItemEvent) => void;
}
export interface SplitButtonItemEvent {
  item: SplitButtonItem;
  index: number;
  originalEvent: React.MouseEvent | React.KeyboardEvent;
}
export interface SplitButtonProps extends ButtonProps {
  model?: SplitButtonItem[];
  menuIcon?: React.ReactNode;
  menuButtonAriaLabel?: string;
  onItemClick?: (event: SplitButtonItemEvent) => void;
}
export declare function SplitButton(props: SplitButtonProps): React.JSX.Element;
export interface TooltipProps {
  children: React.ReactElement;
  content?: React.ReactNode;
  position?: TooltipPosition;
  rtl?: boolean;
  className?: string;
  id?: string;
}
export declare function Tooltip(props: TooltipProps): React.ReactNode;
