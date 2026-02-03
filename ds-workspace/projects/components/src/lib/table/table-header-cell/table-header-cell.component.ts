import { Component, input, output } from '@angular/core';
import { SortDirection } from '../table.model';

@Component({
  selector: 'ds-table-header-cell',
  standalone: true,
  templateUrl: './table-header-cell.component.html',
  styleUrl: './table-header-cell.component.scss'
})
export class TableHeaderCellComponent {
  label = input.required<string>();
  direction = input<SortDirection>(null);

  sort = output<void>();

  protected onSort(): void {
    this.sort.emit();
  }
}
