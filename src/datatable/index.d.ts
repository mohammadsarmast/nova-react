import type * as React from 'react';
import type { StyledProps } from '../shared/types.js';
import type { DatatableThemeColors } from '../shared/theme-types.js';
export type { DatatableThemeColors } from '../shared/theme-types.js';
export { resolveDatatableThemeColors, datatableColorsToCssVars } from '../shared/theme-types.js';

export type SortOrder = 1 | -1;
export interface SortMeta { field: string; order: SortOrder }
export interface SortState { sortField?: string | null; sortOrder?: SortOrder | null; multiSortMeta?: SortMeta[] }
export type FilterMatchMode = 'contains' | 'startsWith' | 'endsWith' | 'equals' | 'notEquals' | 'lt' | 'lte' | 'gt' | 'gte' | 'in' | 'between';
export interface FilterConstraint { value?: unknown; matchMode?: FilterMatchMode }
export interface FilterMeta extends FilterConstraint { operator?: 'and' | 'or'; constraints?: FilterConstraint[]; dataType?: 'text' | 'numeric' | 'boolean' | 'date' }
export type TableFilters = Record<string, FilterMeta>;
export interface PageEvent { first: number; rows: number; page: number; pageCount: number; totalRecords: number }
export interface FilterEvent { filters: TableFilters; first: number }
export type TableSelectionMode = 'single' | 'multiple' | 'radiobutton' | 'checkbox';
export type TableSelection<T, Mode extends TableSelectionMode | undefined> = Mode extends 'multiple' | 'checkbox' ? T[] : Mode extends 'single' | 'radiobutton' ? T | null : T | T[] | null;
export interface ColumnProps<T = Record<string, unknown>> {
  field?: string;
  columnKey?: string;
  header?: React.ReactNode;
  body?: React.ReactNode | ((row: T, context: { rowIndex: number; field?: string }) => React.ReactNode);
  sortable?: boolean;
  sortField?: string;
  filter?: boolean;
  filterField?: string;
  filterPlaceholder?: string;
  showFilterMenu?: boolean;
  filterElement?: (context: { value: unknown; field?: string; filterModel?: FilterMeta; filterCallback: (value: unknown) => void }) => React.ReactNode;
  selectionMode?: 'single' | 'multiple';
  expander?: boolean;
  rowEditor?: boolean;
  editor?: (context: { rowData: T; value: unknown; field?: string; rowIndex: number; editorCallback: (value: unknown) => void }) => React.ReactNode;
  frozen?: boolean;
  resizable?: boolean;
  minWidth?: number;
  maxWidth?: number;
  width?: number | string;
  className?: string;
  headerClassName?: string;
  bodyClassName?: string;
  style?: React.CSSProperties;
  headerStyle?: React.CSSProperties;
  bodyStyle?: React.CSSProperties;
  exportable?: boolean;
  exportValue?: (row: T) => unknown;
}
export declare function Column<T = Record<string, unknown>>(props: ColumnProps<T>): React.JSX.Element | null;
export interface TableRowEvent<T> { data: T; index: number; originalEvent: React.MouseEvent<HTMLTableRowElement> }
export interface DataTableProps<T = Record<string, unknown>, Mode extends TableSelectionMode | undefined = undefined> extends StyledProps, SortState {
  value?: T[];
  children?: React.ReactNode;
  dataKey?: string;
  lazy?: boolean;
  paginator?: boolean;
  rows?: number;
  first?: number;
  totalRecords?: number;
  rowsPerPageOptions?: number[];
  onPage?: (event: PageEvent) => void;
  onSort?: (event: SortState) => void;
  onFilter?: (event: FilterEvent) => void;
  onGlobalFilter?: (event: FilterEvent & { value: unknown }) => void;
  filterDelay?: number;
  sortMode?: 'single' | 'multiple';
  removableSort?: boolean;
  filters?: TableFilters;
  filterDisplay?: 'menu' | 'row';
  globalFilter?: string;
  globalFilterFields?: string[];
  showGlobalFilter?: boolean;
  globalFilterPlaceholder?: string;
  paginatorPosition?: 'top' | 'bottom' | 'both';
  selection?: TableSelection<T, Mode>;
  selectionMode?: Mode;
  onSelectionChange?: (event: { value: TableSelection<T, Mode>; data: TableSelection<T, Mode> }) => void;
  metaKeySelection?: boolean;
  selectionPageOnly?: boolean;
  selectAll?: boolean;
  onSelectAllChange?: (event: { checked: boolean }) => void;
  isDataSelectable?: (row: T) => boolean;
  expandedRows?: T[] | Record<string, boolean>;
  onRowToggle?: (event: { data: T[] | Record<string, boolean> }) => void;
  rowExpansionTemplate?: (row: T) => React.ReactNode;
  onRowExpand?: (event: { data: T }) => void;
  onRowCollapse?: (event: { data: T }) => void;
  editMode?: 'cell' | 'row';
  onCellEditComplete?: (event: { rowData: T; newValue: unknown; field?: string; originalEvent: null }) => void;
  onRowEditComplete?: (event: { newData: T; data: T; index: number }) => void;
  editingRows?: Record<string, boolean>;
  onRowEditChange?: (event: { data: Record<string, boolean> }) => void;
  loading?: boolean;
  emptyMessage?: React.ReactNode;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  size?: 'small' | 'normal' | 'large';
  showGridlines?: boolean;
  stripedRows?: boolean;
  scrollable?: boolean;
  scrollHeight?: string;
  frozenValue?: T[];
  rowClassName?: string | ((row: T) => string);
  cellClassName?: string | ((row: T, context: { field?: string; rowIndex: number; columnIndex: number }) => string);
  resizableColumns?: boolean;
  columnWidths?: Record<string, number>;
  onColumnResize?: (event: { widths: Record<string, number>; columnKey?: string; width?: number; element?: HTMLElement }) => void;
  reorderableRows?: boolean;
  onRowReorder?: (event: { value: T[]; dragIndex: number; dropIndex: number; originalEvent: React.DragEvent }) => void;
  tableStyle?: React.CSSProperties;
  locale?: string;
  colors?: Partial<DatatableThemeColors>;
  fontFamily?: string;
  paginatorTemplate?: string;
  currentPageReportTemplate?: string;
  paginatorLeft?: React.ReactNode;
  paginatorRight?: React.ReactNode;
  stateStorage?: 'session' | 'local';
  stateKey?: string;
  onRowSelect?: (event: { data: T }) => void;
  onRowUnselect?: (event: { data: T }) => void;
  onRowClick?: (event: TableRowEvent<T>) => void;
  onRowDoubleClick?: (event: TableRowEvent<T>) => void;
  onContextMenu?: (event: TableRowEvent<T>) => void;
  contextMenuSelection?: T | null;
  onContextMenuSelectionChange?: (event: { value: T }) => void;
  showHeaders?: boolean;
  responsiveLayout?: 'scroll' | 'stack';
  exportFileName?: string;
  tableProps?: React.TableHTMLAttributes<HTMLTableElement>;
}
export interface DataTableHandle<T = Record<string, unknown>> {
  exportCSV(options?: { fileName?: string }): void;
  clearFilters(): void;
  getProcessedRows(): T[];
  getTableElement(): HTMLTableElement | null;
}
export declare function DataTable<T = Record<string, unknown>, Mode extends TableSelectionMode | undefined = undefined>(props: DataTableProps<T, Mode> & React.RefAttributes<DataTableHandle<T>>): React.JSX.Element;
export default DataTable;
export interface PaginatorProps {
  first?: number;
  rows?: number;
  totalRecords?: number;
  rowsPerPageOptions?: number[];
  onPageChange?: (event: PageEvent) => void;
  onRowsChange?: (event: PageEvent) => void;
  template?: string;
  currentPageReportTemplate?: string;
  left?: React.ReactNode;
  right?: React.ReactNode;
  rtl?: boolean;
  locale?: string;
  labels?: Record<string, string>;
  className?: string;
}
export declare function Paginator(props: PaginatorProps): React.JSX.Element;
export interface TableProcessingOptions<T> extends SortState {
  value?: T[];
  lazy?: boolean;
  paginator?: boolean;
  first?: number;
  rows?: number;
  totalRecords?: number;
  filters?: TableFilters;
  globalFilter?: string;
  globalFilterFields?: string[];
}
export declare function processTableData<T>(options: TableProcessingOptions<T>): { rows: T[]; allRows: T[]; totalRecords: number; first?: number };
export declare function sortData<T>(data: T[], state: SortState): T[];
export declare function getNextSingleSortState(state: SortState & { field: string; removableSort?: boolean }): { sortField: string | null; sortOrder: SortOrder | null };
export declare function getNextMultiSortState(state: { field: string; multiSortMeta?: SortMeta[]; removableSort?: boolean }): SortMeta[];
export declare const FILTER_MATCH_MODES: { [K in FilterMatchMode]: K };
export declare function filterData<T>(data: T[], filters?: TableFilters, globalFilter?: string, globalFilterFields?: string[]): T[];
export declare function createEmptyFilters<T>(columns?: ColumnProps<T>[]): TableFilters;
export declare function paginateData<T>(data: T[], first?: number, rows?: number): T[];
export declare function createPageEvent(event: PageEvent): PageEvent;
export declare function clampFirst(first?: number, rows?: number, totalRecords?: number): number;
export declare function exportDataAsCsv<T>(options?: { data?: T[]; columns?: ColumnProps<T>[]; fileName?: string }): void;
export declare function getFieldValue<T, K extends keyof T>(row: T, field: K): T[K];
export declare function getFieldValue(row: unknown, field: string): unknown;
export declare function setFieldValue<T>(row: T, field: string, value: unknown): T;
export declare function resolveLocale(rtl?: boolean, locale?: string): string;
export interface DataTableLocale { aria: Record<string, string>; paginator: { currentPageReport: string; showingReport: string }; search: { placeholder: string } }
export declare function resolveDataTableLocale(locale?: string): DataTableLocale;
export declare function toPersianDigits(value: unknown): string;
export declare function formatTemplate(template: string, values: Record<string, unknown>): string;
export declare function getSelectionData<T>(selection: T): T;
