import { TemplateRef } from '@angular/core';

export interface ColumnDef<T = unknown> {
  key: keyof T | string;
  header: string;
  sortable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
  cellTemplate?: TemplateRef<CellTemplateContext<T>>;
}

export interface CellTemplateContext<T> {
  $implicit: unknown;
  row: T;
  column: ColumnDef<T>;
}

export type SortDirection = 'asc' | 'desc' | null;

export interface SortState {
  column: string;
  direction: SortDirection;
}

export interface PaginationConfig {
  pageSize: number;
  pageSizeOptions?: number[];
  showFirstLast?: boolean;
}

export interface PageEvent {
  pageIndex: number;
  pageSize: number;
  totalItems: number;
}
