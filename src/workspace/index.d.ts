import type * as React from 'react';
import type { StyledProps } from '../shared/types.js';
import type { WorkspaceThemeColors } from '../shared/theme-types.js';
export type { WorkspaceThemeColors } from '../shared/theme-types.js';
export { resolveWorkspaceThemeColors, workspaceColorsToCssVars } from '../shared/theme-types.js';

export type WorkspaceId = string | number;
export type WorkspaceLayout = 'free' | 'flow';
export interface WorkspacePoint { x: number; y: number }
export interface WorkspaceRect { left: number; top: number; width: number; height: number }
export interface WorkspaceItemDetails<T = unknown> extends WorkspacePoint {
  id: WorkspaceId;
  layout: WorkspaceLayout;
  width?: number;
  height?: number;
  data?: T;
}
export interface WorkspaceSelectionEvent<T = unknown> {
  value: WorkspaceId[];
  selection: WorkspaceId[];
  selectedItems: WorkspaceItemDetails<T>[];
  items: WorkspaceItemDetails<T>[];
}
export interface WorkspaceProps<T = unknown> extends StyledProps {
  children?: React.ReactNode;
  selection?: WorkspaceId[];
  defaultSelection?: WorkspaceId[];
  onSelectionChange?: (event: WorkspaceSelectionEvent<T>) => void;
  selectionMode?: 'single' | 'multiple';
  disabled?: boolean;
  defaultLayoutLocked?: boolean;
  layoutLocked?: boolean;
  onLayoutLockedChange?: (event: { value: boolean; layoutLocked: boolean }) => void;
  showLayoutLockButton?: boolean;
  layoutLockButtonLabel?: string;
  onItemPositionChange?: (id: WorkspaceId, position: WorkspacePoint) => void;
  onMarqueeSelect?: (event: Omit<WorkspaceSelectionEvent<T>, 'selection'> & { hitIds: WorkspaceId[]; rect: WorkspaceRect }) => void;
  onItemClick?: (event: { id: WorkspaceId; item: WorkspaceItemDetails<T>; selected: boolean; selection: WorkspaceId[]; selectedItems: WorkspaceItemDetails<T>[]; items: WorkspaceItemDetails<T>[]; originalEvent: PointerEvent }) => void;
  height?: number | string;
  colors?: Partial<WorkspaceThemeColors>;
  ariaLabel?: string;
}
export declare function Workspace<T = unknown>(props: WorkspaceProps<T>): React.JSX.Element;
export default Workspace;
export interface WorkspaceItemProps<T = unknown> extends Omit<React.HTMLAttributes<HTMLDivElement>, 'id'> {
  id: WorkspaceId;
  layout?: WorkspaceLayout;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  data?: T;
  disabled?: boolean;
}
export declare function WorkspaceItem<T = unknown>(props: WorkspaceItemProps<T>): React.JSX.Element;
export interface WorkspacePanelProps extends StyledProps {
  open?: boolean;
  onClose?: React.MouseEventHandler<HTMLButtonElement>;
  title?: string;
  children?: React.ReactNode;
  height?: number | string;
  footer?: React.ReactNode;
  colors?: Partial<WorkspaceThemeColors>;
}
export declare function WorkspacePanel(props: WorkspacePanelProps): React.JSX.Element | null;
export interface WorkspaceRegisteredItem<T = unknown> extends Omit<WorkspaceItemDetails<T>, 'x' | 'y'> {
  x?: number;
  y?: number;
  element?: HTMLElement | null;
}
export interface WorkspaceContextValue {
  selection: WorkspaceId[];
  selectedSet: Set<WorkspaceId>;
  positions: Record<WorkspaceId, WorkspacePoint>;
  registerItem(item: WorkspaceRegisteredItem): void;
  unregisterItem(id: WorkspaceId): void;
  handleItemPointerDown(event: React.PointerEvent, id: WorkspaceId): void;
  disabled: boolean;
  rtl: boolean;
  layoutLocked: boolean;
}
export declare function useWorkspaceContext(): WorkspaceContextValue;
export type WorkspaceModifiers = Partial<Pick<KeyboardEvent, 'shiftKey' | 'altKey' | 'ctrlKey' | 'metaKey'>>;
export declare function normalizeSelection(selection?: WorkspaceId | WorkspaceId[] | null): WorkspaceId[];
export declare function isSelected(selection: WorkspaceId | WorkspaceId[] | null, id: WorkspaceId): boolean;
export declare function applyItemSelection(selection: WorkspaceId | WorkspaceId[] | null, itemId: WorkspaceId, modifiers?: WorkspaceModifiers, options?: { selectionMode?: 'single' | 'multiple' }): WorkspaceId[];
export declare function applyMarqueeSelection(selection: WorkspaceId | WorkspaceId[] | null, hitIds: WorkspaceId[], modifiers?: WorkspaceModifiers, options?: { selectionMode?: 'single' | 'multiple' }): WorkspaceId[];
export declare function getMarqueeHitIds(items: Array<WorkspacePoint & { id: WorkspaceId; width: number; height: number }>, rect: WorkspaceRect): WorkspaceId[];
export declare function getItemBounds(item: WorkspaceRegisteredItem | null, container: HTMLElement | null, positions?: Record<WorkspaceId, WorkspacePoint>): WorkspacePoint & { width?: number; height?: number };
export declare function getItemsForMarquee(items: Map<WorkspaceId, WorkspaceRegisteredItem>, container: HTMLElement | null, positions?: Record<WorkspaceId, WorkspacePoint>): Array<WorkspacePoint & { id: WorkspaceId; width?: number; height?: number }>;
export declare function resolveWorkspaceItems<T = unknown>(selection: WorkspaceId | WorkspaceId[] | null, items: Map<WorkspaceId, WorkspaceRegisteredItem<T>> | Record<WorkspaceId, WorkspaceRegisteredItem<T>>, positions?: Record<WorkspaceId, WorkspacePoint>, container?: HTMLElement | null): WorkspaceItemDetails<T>[];
