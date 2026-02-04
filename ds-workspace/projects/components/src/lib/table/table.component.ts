import {
  Component,
  input,
  output,
  computed,
  signal,
  TrackByFunction,
  contentChild,
  TemplateRef,
  effect
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { CdkTableModule } from '@angular/cdk/table';
import { SelectionModel } from '@angular/cdk/collections';
import { ColumnDef, SortState, SortDirection, PaginationConfig, PageEvent } from './table.model';
import { TableHeaderCellComponent } from './table-header-cell/table-header-cell.component';
import { PaginationComponent } from './pagination/pagination.component';

@Component({
  selector: 'ds-table',
  standalone: true,
  imports: [NgTemplateOutlet, CdkTableModule, TableHeaderCellComponent, PaginationComponent],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss'
})
export class TableComponent<T extends object> {
  data = input.required<T[]>();
  columns = input.required<ColumnDef<T>[]>();
  trackBy = input<TrackByFunction<T>>((index: number) => index);
  selectable = input<boolean>(false);
  sortable = input<boolean>(false);
  pagination = input<PaginationConfig | null>(null);
  emptyMessage = input<string>('Brak danych do wyświetlenia');
  rowClickable = input<boolean>(false);

  sortChange = output<SortState>();
  selectionChange = output<T[]>();
  pageChange = output<PageEvent>();
  rowClick = output<T>();

  protected sortState = signal<SortState>({ column: '', direction: null });
  protected currentPage = signal<number>(0);
  protected selection = new SelectionModel<T>(true, []);

  emptyTemplate = contentChild<TemplateRef<unknown>>('empty');
  actionsTemplate = contentChild<TemplateRef<{ $implicit: T }>>('actions');

  protected displayedColumns = computed(() => {
    const cols = this.columns().map(col => col.key as string);
    const withSelect = this.selectable() ? ['select', ...cols] : cols;
    return this.hasActionsColumn() ? [...withSelect, 'actions'] : withSelect;
  });

  protected hasActionsColumn = computed(() => this.rowClickable() || !!this.actionsTemplate());

  protected sortedData = computed(() => {
    const sort = this.sortState();
    if (!sort.column || !sort.direction) {
      return this.data();
    }
    return [...this.data()].sort((a, b) => this.compareValues(a, b, sort));
  });

  protected processedData = computed(() => {
    const data = this.sortedData();
    const paginationConfig = this.pagination();

    if (!paginationConfig) {
      return data;
    }

    const start = this.currentPage() * paginationConfig.pageSize;
    return data.slice(start, start + paginationConfig.pageSize);
  });

  protected totalItems = computed(() => this.data().length);

  protected isAllSelected = computed(() => {
    const numSelected = this.selection.selected.length;
    const numRows = this.processedData().length;
    return numRows > 0 && numSelected === numRows;
  });

  protected isIndeterminate = computed(() => {
    const numSelected = this.selection.selected.length;
    const numRows = this.processedData().length;
    return numSelected > 0 && numSelected < numRows;
  });

  constructor() {
    effect(() => {
      this.data();
      this.selection.clear();
    });
  }

  protected onSort(column: ColumnDef<T>): void {
    if (!this.sortable() || !column.sortable) return;

    const current = this.sortState();
    const direction: SortDirection =
      current.column !== column.key ? 'asc' :
      current.direction === 'asc' ? 'desc' :
      current.direction === 'desc' ? null : 'asc';

    const newState: SortState = {
      column: direction ? (column.key as string) : '',
      direction
    };

    this.sortState.set(newState);
    this.sortChange.emit(newState);
  }

  protected toggleAllRows(): void {
    if (this.isAllSelected()) {
      this.selection.clear();
    } else {
      this.selection.select(...this.processedData());
    }
    this.selectionChange.emit(this.selection.selected);
  }

  protected toggleRow(row: T): void {
    this.selection.toggle(row);
    this.selectionChange.emit(this.selection.selected);
  }

  protected isSelected(row: T): boolean {
    return this.selection.isSelected(row);
  }

  protected onPageChange(event: PageEvent): void {
    this.currentPage.set(event.pageIndex);
    this.selection.clear();
    this.selectionChange.emit([]);
    this.pageChange.emit(event);
  }

  protected getCellValue(row: T, column: ColumnDef<T>): unknown {
    return row[column.key as keyof T];
  }

  protected getColumnAlign(column: ColumnDef<T>): string {
    return column.align ?? 'left';
  }

  protected onRowClick(row: T, event: Event): void {
    if (!this.rowClickable()) return;

    const target = event.target as HTMLElement;
    if (target.closest('input, button, a, .ds-table-actions')) return;

    this.rowClick.emit(row);
  }

  private compareValues(a: T, b: T, sort: SortState): number {
    const aVal = a[sort.column as keyof T];
    const bVal = b[sort.column as keyof T];

    let result: number;
    if (aVal == null && bVal == null) result = 0;
    else if (aVal == null) result = 1;
    else if (bVal == null) result = -1;
    else if (typeof aVal === 'number' && typeof bVal === 'number') result = aVal - bVal;
    else result = String(aVal).localeCompare(String(bVal));

    return sort.direction === 'desc' ? -result : result;
  }
}
