import { Component, input, output, computed, signal, effect } from '@angular/core';
import { PageEvent } from '../table.model';

@Component({
  selector: 'ds-pagination',
  standalone: true,
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.scss'
})
export class PaginationComponent {
  totalItems = input.required<number>();
  pageSize = input<number>(10);
  pageSizeOptions = input<number[]>([5, 10, 25, 50]);
  showFirstLast = input<boolean>(true);
  currentPage = input<number>(0);

  pageChange = output<PageEvent>();

  protected internalPage = signal(0);

  protected totalPages = computed(() => {
    return Math.ceil(this.totalItems() / this.pageSize());
  });

  protected startItem = computed(() => {
    if (this.totalItems() === 0) return 0;
    return this.internalPage() * this.pageSize() + 1;
  });

  protected endItem = computed(() => {
    const end = (this.internalPage() + 1) * this.pageSize();
    return Math.min(end, this.totalItems());
  });

  protected canGoPrevious = computed(() => this.internalPage() > 0);
  protected canGoNext = computed(() => this.internalPage() < this.totalPages() - 1);

  constructor() {
    effect(() => {
      this.internalPage.set(this.currentPage());
    }, { allowSignalWrites: true });
  }

  protected goToFirst(): void {
    if (this.canGoPrevious()) {
      this.internalPage.set(0);
      this.emitPageChange();
    }
  }

  protected goToPrevious(): void {
    if (this.canGoPrevious()) {
      this.internalPage.update(p => p - 1);
      this.emitPageChange();
    }
  }

  protected goToNext(): void {
    if (this.canGoNext()) {
      this.internalPage.update(p => p + 1);
      this.emitPageChange();
    }
  }

  protected goToLast(): void {
    if (this.canGoNext()) {
      this.internalPage.set(this.totalPages() - 1);
      this.emitPageChange();
    }
  }

  protected onPageSizeChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    const newPageSize = parseInt(select.value, 10);
    this.internalPage.set(0);
    this.pageChange.emit({
      pageIndex: 0,
      pageSize: newPageSize,
      totalItems: this.totalItems()
    });
  }

  private emitPageChange(): void {
    this.pageChange.emit({
      pageIndex: this.internalPage(),
      pageSize: this.pageSize(),
      totalItems: this.totalItems()
    });
  }
}
