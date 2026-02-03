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

  sortChange = output<SortState>();
  selectionChange = output<T[]>();
  pageChange = output<PageEvent>();

  protected sortState = signal<SortState>({ column: '', direction: null });
  protected currentPage = signal<number>(0);
  protected selection = new SelectionModel<T>(true, []);

  emptyTemplate = contentChild<TemplateRef<unknown>>('empty');

  protected displayedColumns = computed(() => {
    const cols = this.columns().map(col => col.key as string);
    if (this.selectable()) {
      return ['select', ...cols];
    }
    return cols;
  });

  protected processedData = computed(() => {
    let result = [...this.data()];

    const sort = this.sortState();
    if (sort.column && sort.direction) {
      result = this.sortData(result, sort);
    }

    const paginationConfig = this.pagination();
    if (paginationConfig) {
      const start = this.currentPage() * paginationConfig.pageSize;
      const end = start + paginationConfig.pageSize;
      result = result.slice(start, end);
    }

    return result;
  });

  protected totalItems = computed(() => {
    let result = [...this.data()];
    const sort = this.sortState();
    if (sort.column && sort.direction) {
      result = this.sortData(result, sort);
    }
    return result.length;
  });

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

    const currentSort = this.sortState();
    let direction: SortDirection;

    if (currentSort.column !== column.key) {
      direction = 'asc';
    } else {
      direction = currentSort.direction === 'asc' ? 'desc' : currentSort.direction === 'desc' ? null : 'asc';
    }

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
      this.processedData().forEach(row => this.selection.select(row));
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

  private sortData(data: T[], sort: SortState): T[] {
    return data.sort((a, b) => {
      const aValue = a[sort.column as keyof T];
      const bValue = b[sort.column as keyof T];

      let comparison = 0;
      if (aValue == null && bValue == null) {
        comparison = 0;
      } else if (aValue == null) {
        comparison = 1;
      } else if (bValue == null) {
        comparison = -1;
      } else if (typeof aValue === 'string' && typeof bValue === 'string') {
        comparison = aValue.localeCompare(bValue);
      } else if (typeof aValue === 'number' && typeof bValue === 'number') {
        comparison = aValue - bValue;
      } else {
        comparison = String(aValue).localeCompare(String(bValue));
      }

      return sort.direction === 'desc' ? -comparison : comparison;
    });
  }
}
