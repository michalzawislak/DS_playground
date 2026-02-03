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

  protected totalPages = computed(() => Math.ceil(this.totalItems() / this.pageSize()));
  protected canGoPrevious = computed(() => this.internalPage() > 0);
  protected canGoNext = computed(() => this.internalPage() < this.totalPages() - 1);

  protected startItem = computed(() =>
    this.totalItems() === 0 ? 0 : this.internalPage() * this.pageSize() + 1
  );

  protected endItem = computed(() =>
    Math.min((this.internalPage() + 1) * this.pageSize(), this.totalItems())
  );

  constructor() {
    effect(() => this.internalPage.set(this.currentPage()), { allowSignalWrites: true });
  }

  protected goToFirst(): void {
    this.goToPage(0);
  }

  protected goToPrevious(): void {
    this.goToPage(this.internalPage() - 1);
  }

  protected goToNext(): void {
    this.goToPage(this.internalPage() + 1);
  }

  protected goToLast(): void {
    this.goToPage(this.totalPages() - 1);
  }

  protected onPageSizeChange(event: Event): void {
    const newPageSize = parseInt((event.target as HTMLSelectElement).value, 10);
    this.internalPage.set(0);
    this.pageChange.emit({ pageIndex: 0, pageSize: newPageSize, totalItems: this.totalItems() });
  }

  private goToPage(page: number): void {
    const validPage = Math.max(0, Math.min(page, this.totalPages() - 1));
    if (validPage !== this.internalPage()) {
      this.internalPage.set(validPage);
      this.pageChange.emit({
        pageIndex: validPage,
        pageSize: this.pageSize(),
        totalItems: this.totalItems()
      });
    }
  }
}
