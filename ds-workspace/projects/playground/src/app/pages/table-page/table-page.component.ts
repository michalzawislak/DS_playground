import { Component, signal } from '@angular/core';
import { TableComponent, ColumnDef, SortState, PageEvent, PaginationComponent, ButtonComponent } from 'components';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

@Component({
  selector: 'app-table-page',
  standalone: true,
  imports: [TableComponent, PaginationComponent, ButtonComponent],
  template: `
    <div class="page">
      <header class="page-header">
        <h1>Table</h1>
        <p>Komponent tabeli z sortowaniem, paginacją i zaznaczaniem wierszy.</p>
      </header>

      <section class="section">
        <h2>Podstawowa tabela</h2>
        <p class="section-desc">Prosta tabela z danymi bez dodatkowych funkcji.</p>

        <div class="preview">
          <ds-table [data]="basicUsers" [columns]="basicColumns" />
        </div>

        <div class="code">
          <pre><code>&lt;ds-table [data]="users" [columns]="columns" /&gt;</code></pre>
        </div>
      </section>

      <section class="section">
        <h2>Sortowanie</h2>
        <p class="section-desc">Kliknij nagłówek kolumny, aby posortować dane.</p>

        <div class="preview">
          <ds-table
            [data]="users()"
            [columns]="sortableColumns"
            [sortable]="true"
            (sortChange)="onSortChange($event)"
          />

          @if (currentSort().column) {
            <div class="info-box">
              Sortowanie: <strong>{{ currentSort().column }}</strong>
              ({{ currentSort().direction === 'asc' ? 'rosnąco' : 'malejąco' }})
            </div>
          }
        </div>
      </section>

      <section class="section">
        <h2>Zaznaczanie wierszy</h2>
        <p class="section-desc">Zaznacz wiersze za pomocą checkboxów.</p>

        <div class="preview">
          <ds-table
            [data]="basicUsers"
            [columns]="basicColumns"
            [selectable]="true"
            (selectionChange)="onSelectionChange($event)"
          />

          @if (selectedUsers().length > 0) {
            <div class="info-box">
              Zaznaczono: <strong>{{ selectedUsers().length }}</strong> użytkowników
              ({{ selectedUserNames() }})
            </div>
          }
        </div>
      </section>

      <section class="section">
        <h2>Paginacja</h2>
        <p class="section-desc">Tabela z paginacją dla dużych zbiorów danych.</p>

        <div class="preview">
          <ds-table
            [data]="users()"
            [columns]="basicColumns"
            [pagination]="{ pageSize: 5, pageSizeOptions: [5, 10, 25] }"
            (pageChange)="onPageChange($event)"
          />

          @if (lastPageEvent()) {
            <div class="info-box">
              Strona: {{ lastPageEvent()!.pageIndex + 1 }},
              Rozmiar: {{ lastPageEvent()!.pageSize }},
              Wszystkich: {{ lastPageEvent()!.totalItems }}
            </div>
          }
        </div>
      </section>

      <section class="section">
        <h2>Klikalny wiersz</h2>
        <p class="section-desc">Cały wiersz jest klikalny, chevron wskazuje możliwość interakcji.</p>

        <div class="preview">
          <ds-table
            [data]="basicUsers"
            [columns]="basicColumns"
            [rowClickable]="true"
            (rowClick)="onRowClick($event)"
          />

          @if (clickedUser()) {
            <div class="info-box">
              Kliknięto: <strong>{{ clickedUser()!.name }}</strong> ({{ clickedUser()!.email }})
            </div>
          }
        </div>

        <div class="code">
          <pre><code>&lt;ds-table
  [data]="users"
  [columns]="columns"
  [rowClickable]="true"
  (rowClick)="onRowClick($event)"
/&gt;</code></pre>
        </div>
      </section>

      <section class="section">
        <h2>Przyciski akcji</h2>
        <p class="section-desc">Własny template dla przycisków akcji w każdym wierszu.</p>

        <div class="preview">
          <ds-table [data]="basicUsers" [columns]="basicColumns">
            <ng-template #actions let-row>
              <ds-button variant="ghost" size="sm" (clicked)="onEdit(row)">Edytuj</ds-button>
              <ds-button variant="danger" size="sm" (clicked)="onDelete(row)">Usuń</ds-button>
            </ng-template>
          </ds-table>

          @if (actionLog().length > 0) {
            <div class="info-box">
              Ostatnia akcja: {{ actionLog()[actionLog().length - 1] }}
            </div>
          }
        </div>

        <div class="code">
          <pre><code>&lt;ds-table [data]="users" [columns]="columns"&gt;
  &lt;ng-template #actions let-row&gt;
    &lt;ds-button variant="ghost" size="sm" (clicked)="onEdit(row)"&gt;Edytuj&lt;/ds-button&gt;
    &lt;ds-button variant="danger" size="sm" (clicked)="onDelete(row)"&gt;Usuń&lt;/ds-button&gt;
  &lt;/ng-template&gt;
&lt;/ds-table&gt;</code></pre>
        </div>
      </section>

      <section class="section">
        <h2>Chevron + akcje</h2>
        <p class="section-desc">Można łączyć klikalny wiersz z przyciskami akcji.</p>

        <div class="preview">
          <ds-table
            [data]="basicUsers"
            [columns]="basicColumns"
            [rowClickable]="true"
            (rowClick)="onRowClick($event)"
          >
            <ng-template #actions let-row>
              <ds-button variant="ghost" size="sm" (clicked)="onEdit(row)">Edytuj</ds-button>
            </ng-template>
          </ds-table>
        </div>
      </section>

      <section class="section">
        <h2>Pełny przykład</h2>
        <p class="section-desc">Tabela z wszystkimi funkcjami: sortowanie, zaznaczanie i paginacja.</p>

        <div class="preview">
          <ds-table
            [data]="users()"
            [columns]="sortableColumns"
            [sortable]="true"
            [selectable]="true"
            [pagination]="{ pageSize: 5, pageSizeOptions: [5, 10, 25], showFirstLast: true }"
            (sortChange)="onFullSortChange($event)"
            (selectionChange)="onFullSelectionChange($event)"
            (pageChange)="onFullPageChange($event)"
          />

          <div class="stats-grid">
            <div class="stat-box">
              <span class="stat-label">Sortowanie</span>
              <span class="stat-value">
                {{ fullSort().column || 'brak' }}
                @if (fullSort().direction) {
                  ({{ fullSort().direction }})
                }
              </span>
            </div>
            <div class="stat-box">
              <span class="stat-label">Zaznaczonych</span>
              <span class="stat-value">{{ fullSelection().length }}</span>
            </div>
            <div class="stat-box">
              <span class="stat-label">Strona</span>
              <span class="stat-value">{{ fullPage().pageIndex + 1 }} / {{ Math.ceil(users().length / fullPage().pageSize) }}</span>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <h2>Pusty stan</h2>
        <p class="section-desc">Komunikat gdy brak danych do wyświetlenia.</p>

        <div class="preview">
          <ds-table
            [data]="emptyData"
            [columns]="basicColumns"
            emptyMessage="Nie znaleziono użytkowników spełniających kryteria"
          />
        </div>
      </section>

      <section class="section">
        <h2>Komponent paginacji (standalone)</h2>
        <p class="section-desc">Paginacja może być używana niezależnie od tabeli.</p>

        <div class="preview">
          <ds-pagination
            [totalItems]="100"
            [pageSize]="10"
            [pageSizeOptions]="[10, 20, 50]"
            [currentPage]="standalonePage()"
            (pageChange)="onStandalonePageChange($event)"
          />
        </div>
      </section>

      <section class="section">
        <h2>API - TableComponent</h2>
        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Input</th>
                <th>Typ</th>
                <th>Domyślnie</th>
                <th>Opis</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="prop">data</td>
                <td class="type">T[]</td>
                <td>required</td>
                <td>Tablica danych do wyświetlenia</td>
              </tr>
              <tr>
                <td class="prop">columns</td>
                <td class="type">ColumnDef&lt;T&gt;[]</td>
                <td>required</td>
                <td>Definicje kolumn</td>
              </tr>
              <tr>
                <td class="prop">sortable</td>
                <td class="type">boolean</td>
                <td>false</td>
                <td>Włącza sortowanie</td>
              </tr>
              <tr>
                <td class="prop">selectable</td>
                <td class="type">boolean</td>
                <td>false</td>
                <td>Włącza checkboxy</td>
              </tr>
              <tr>
                <td class="prop">pagination</td>
                <td class="type">PaginationConfig | null</td>
                <td>null</td>
                <td>Konfiguracja paginacji</td>
              </tr>
              <tr>
                <td class="prop">emptyMessage</td>
                <td class="type">string</td>
                <td>'Brak danych...'</td>
                <td>Komunikat dla pustej tabeli</td>
              </tr>
              <tr>
                <td class="prop">trackBy</td>
                <td class="type">TrackByFunction&lt;T&gt;</td>
                <td>index</td>
                <td>Funkcja trackBy dla ngFor</td>
              </tr>
              <tr>
                <td class="prop">rowClickable</td>
                <td class="type">boolean</td>
                <td>false</td>
                <td>Klikalny wiersz z chevronem</td>
              </tr>
              <tr>
                <td class="prop output">(rowClick)</td>
                <td class="type">T</td>
                <td>-</td>
                <td>Kliknięcie w wiersz</td>
              </tr>
              <tr>
                <td class="prop output">(sortChange)</td>
                <td class="type">SortState</td>
                <td>-</td>
                <td>Zmiana sortowania</td>
              </tr>
              <tr>
                <td class="prop output">(selectionChange)</td>
                <td class="type">T[]</td>
                <td>-</td>
                <td>Zmiana zaznaczenia</td>
              </tr>
              <tr>
                <td class="prop output">(pageChange)</td>
                <td class="type">PageEvent</td>
                <td>-</td>
                <td>Zmiana strony/rozmiaru</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="section">
        <h2>Interfejsy</h2>
        <div class="code">
          <pre><code>interface ColumnDef&lt;T&gt; {{ '{' }}
  key: keyof T | string;
  header: string;
  sortable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
  cellTemplate?: TemplateRef&lt;unknown&gt;;
{{ '}' }}

interface SortState {{ '{' }}
  column: string;
  direction: 'asc' | 'desc' | null;
{{ '}' }}

interface PaginationConfig {{ '{' }}
  pageSize: number;
  pageSizeOptions?: number[];
  showFirstLast?: boolean;
{{ '}' }}

interface PageEvent {{ '{' }}
  pageIndex: number;
  pageSize: number;
  totalItems: number;
{{ '}' }}</code></pre>
        </div>
      </section>
    </div>
  `,
  styles: `
    .page {
      max-width: 900px;
    }

    .page-header {
      margin-bottom: var(--ds-space-xl);
    }

    .page-header h1 {
      font-family: var(--ds-font-display);
      font-size: 32px;
      font-weight: 700;
      color: var(--ds-text);
      margin-bottom: var(--ds-space-sm);
    }

    .page-header p {
      color: var(--ds-text-muted);
    }

    .section {
      margin-bottom: var(--ds-space-2xl);
    }

    .section h2 {
      font-size: 20px;
      font-weight: 600;
      color: var(--ds-text);
      margin-bottom: var(--ds-space-md);
    }

    .section-desc {
      color: var(--ds-text-muted);
      margin-bottom: var(--ds-space-md);
      font-size: 14px;
    }

    .preview {
      padding: var(--ds-space-lg);
      background: var(--ds-background);
      border: 1px solid var(--ds-border);
      border-radius: var(--ds-radius-xl);
    }

    .code {
      margin-top: var(--ds-space-md);
      padding: var(--ds-space-md);
      background: var(--ds-surface-elevated);
      border: 1px solid var(--ds-border);
      border-radius: var(--ds-radius-md);
    }

    .code pre {
      font-family: var(--ds-font-mono);
      font-size: 13px;
      color: var(--ds-text);
      white-space: pre-wrap;
    }

    .info-box {
      margin-top: var(--ds-space-md);
      padding: var(--ds-space-md);
      background: rgba(99, 102, 241, 0.1);
      border: 1px solid rgba(99, 102, 241, 0.3);
      border-radius: var(--ds-radius-md);
      color: var(--ds-text);
      font-size: 14px;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: var(--ds-space-md);
      margin-top: var(--ds-space-md);
    }

    .stat-box {
      padding: var(--ds-space-md);
      background: var(--ds-surface);
      border: 1px solid var(--ds-border);
      border-radius: var(--ds-radius-md);
    }

    .stat-label {
      display: block;
      font-size: 12px;
      color: var(--ds-text-muted);
      margin-bottom: var(--ds-space-xs);
    }

    .stat-value {
      font-size: 16px;
      font-weight: 600;
      color: var(--ds-text);
    }

    .table-wrapper {
      background: var(--ds-surface);
      border: 1px solid var(--ds-border);
      border-radius: var(--ds-radius-xl);
      overflow: hidden;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 14px;
    }

    thead {
      background: var(--ds-surface-elevated);
    }

    th, td {
      padding: var(--ds-space-md);
      text-align: left;
    }

    th {
      font-weight: 500;
      color: var(--ds-text);
    }

    td {
      border-top: 1px solid var(--ds-border);
      color: var(--ds-text-muted);
    }

    td.prop {
      font-family: var(--ds-font-mono);
      color: var(--ds-primary);
    }

    td.prop.output {
      color: var(--ds-success);
    }

    td.type {
      font-family: var(--ds-font-mono);
      font-size: 13px;
    }
  `
})
export class TablePageComponent {
  protected Math = Math;

  emptyData: User[] = [];

  basicUsers: User[] = [
    { id: 1, name: 'Jan Kowalski', email: 'jan@example.com', role: 'Admin', status: 'active', createdAt: '2024-01-15' },
    { id: 2, name: 'Anna Nowak', email: 'anna@example.com', role: 'User', status: 'active', createdAt: '2024-02-20' },
    { id: 3, name: 'Piotr Wiśniewski', email: 'piotr@example.com', role: 'Editor', status: 'inactive', createdAt: '2024-03-10' }
  ];

  users = signal<User[]>([
    { id: 1, name: 'Jan Kowalski', email: 'jan@example.com', role: 'Admin', status: 'active', createdAt: '2024-01-15' },
    { id: 2, name: 'Anna Nowak', email: 'anna@example.com', role: 'User', status: 'active', createdAt: '2024-02-20' },
    { id: 3, name: 'Piotr Wiśniewski', email: 'piotr@example.com', role: 'Editor', status: 'inactive', createdAt: '2024-03-10' },
    { id: 4, name: 'Maria Zielińska', email: 'maria@example.com', role: 'User', status: 'active', createdAt: '2024-04-05' },
    { id: 5, name: 'Tomasz Lewandowski', email: 'tomasz@example.com', role: 'Admin', status: 'active', createdAt: '2024-05-12' },
    { id: 6, name: 'Katarzyna Dąbrowska', email: 'kasia@example.com', role: 'Editor', status: 'inactive', createdAt: '2024-06-18' },
    { id: 7, name: 'Michał Wójcik', email: 'michal@example.com', role: 'User', status: 'active', createdAt: '2024-07-22' },
    { id: 8, name: 'Ewa Kamińska', email: 'ewa@example.com', role: 'User', status: 'active', createdAt: '2024-08-30' },
    { id: 9, name: 'Robert Szymański', email: 'robert@example.com', role: 'Editor', status: 'inactive', createdAt: '2024-09-14' },
    { id: 10, name: 'Agnieszka Woźniak', email: 'agnieszka@example.com', role: 'Admin', status: 'active', createdAt: '2024-10-01' },
    { id: 11, name: 'Krzysztof Kozłowski', email: 'krzysztof@example.com', role: 'User', status: 'active', createdAt: '2024-11-08' },
    { id: 12, name: 'Magdalena Jankowska', email: 'magda@example.com', role: 'Editor', status: 'active', createdAt: '2024-12-25' }
  ]);

  basicColumns: ColumnDef<User>[] = [
    { key: 'name', header: 'Imię i nazwisko' },
    { key: 'email', header: 'Email' },
    { key: 'role', header: 'Rola' },
    { key: 'status', header: 'Status' }
  ];

  sortableColumns: ColumnDef<User>[] = [
    { key: 'name', header: 'Imię i nazwisko', sortable: true },
    { key: 'email', header: 'Email', sortable: true },
    { key: 'role', header: 'Rola', sortable: true },
    { key: 'createdAt', header: 'Data utworzenia', sortable: true }
  ];

  currentSort = signal<SortState>({ column: '', direction: null });
  selectedUsers = signal<User[]>([]);
  lastPageEvent = signal<PageEvent | null>(null);
  standalonePage = signal(0);

  fullSort = signal<SortState>({ column: '', direction: null });
  fullSelection = signal<User[]>([]);
  fullPage = signal<PageEvent>({ pageIndex: 0, pageSize: 5, totalItems: 12 });

  clickedUser = signal<User | null>(null);
  actionLog = signal<string[]>([]);

  selectedUserNames(): string {
    return this.selectedUsers().map(u => u.name).join(', ');
  }

  onSortChange(state: SortState): void {
    this.currentSort.set(state);
  }

  onSelectionChange(users: User[]): void {
    this.selectedUsers.set(users);
  }

  onPageChange(event: PageEvent): void {
    this.lastPageEvent.set(event);
  }

  onStandalonePageChange(event: PageEvent): void {
    this.standalonePage.set(event.pageIndex);
  }

  onFullSortChange(state: SortState): void {
    this.fullSort.set(state);
  }

  onFullSelectionChange(users: User[]): void {
    this.fullSelection.set(users);
  }

  onFullPageChange(event: PageEvent): void {
    this.fullPage.set(event);
  }

  onRowClick(user: User): void {
    this.clickedUser.set(user);
  }

  onEdit(user: User): void {
    this.actionLog.update(log => [...log, `Edycja: ${user.name}`]);
  }

  onDelete(user: User): void {
    this.actionLog.update(log => [...log, `Usunięcie: ${user.name}`]);
  }
}
