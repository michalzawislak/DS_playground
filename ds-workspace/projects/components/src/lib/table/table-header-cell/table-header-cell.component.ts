import { Component, input, output } from '@angular/core';
import { SortDirection } from '../table.model';

@Component({
  selector: 'ds-table-header-cell',
  standalone: true,
  template: `
    <button type="button" class="ds-header-cell-button" (click)="onSort()">
      <span class="ds-header-cell-label">{{ label() }}</span>
      <span class="ds-header-cell-icon" [class.ds-header-cell-icon--active]="direction()">
        @switch (direction()) {
          @case ('asc') {
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 19V5M5 12l7-7 7 7"/>
            </svg>
          }
          @case ('desc') {
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 5v14M5 12l7 7 7-7"/>
            </svg>
          }
          @default {
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" opacity="0.4">
              <path d="M7 15l5 5 5-5M7 9l5-5 5 5"/>
            </svg>
          }
        }
      </span>
    </button>
  `,
  styles: `
    .ds-header-cell-button {
      display: inline-flex;
      align-items: center;
      gap: var(--ds-space-xs);
      background: none;
      border: none;
      padding: 0;
      font: inherit;
      font-weight: 600;
      color: inherit;
      cursor: pointer;
      
      &:hover {
        color: var(--ds-primary);
        
        .ds-header-cell-icon {
          opacity: 1;
        }
      }
    }
    
    .ds-header-cell-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0.4;
      transition: opacity 0.15s ease;
      
      &.ds-header-cell-icon--active {
        opacity: 1;
        color: var(--ds-primary);
      }
    }
  `
})
export class TableHeaderCellComponent {
  label = input.required<string>();
  direction = input<SortDirection>(null);

  sort = output<void>();

  protected onSort(): void {
    this.sort.emit();
  }
}
