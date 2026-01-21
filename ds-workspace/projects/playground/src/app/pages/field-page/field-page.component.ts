import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { 
  FieldWrapperComponent, 
  InputSearchComponent,
  FieldState 
} from 'components';

@Component({
  selector: 'app-field-page',
  standalone: true,
  imports: [ReactiveFormsModule, FieldWrapperComponent, InputSearchComponent],
  template: `
    <div class="page">
      <header class="page-header">
        <h1>Field</h1>
        <p>Komponenty formularzy z obsługą stanów, walidacji i ikon.</p>
      </header>

      <section class="section">
        <h2>Field Wrapper</h2>
        <p class="section-desc">Bazowy komponent opakowujący pola formularza.</p>
        
        <div class="preview">
          <div class="preview-row">
            <ds-field-wrapper fieldId="demo-1" label="Domyślne pole">
              <input type="text" id="demo-1" placeholder="Wpisz tekst..." />
            </ds-field-wrapper>
          </div>

          <div class="preview-row">
            <ds-field-wrapper 
              fieldId="demo-2" 
              label="Pole z hintem" 
              hint="To jest pomocniczy tekst"
            >
              <input type="text" id="demo-2" placeholder="Wpisz tekst..." />
            </ds-field-wrapper>
          </div>

          <div class="preview-row">
            <ds-field-wrapper 
              fieldId="demo-3" 
              label="Pole wymagane" 
              [showRequiredMarker]="true"
            >
              <input type="text" id="demo-3" placeholder="Wpisz tekst..." />
            </ds-field-wrapper>
          </div>
        </div>
      </section>

      <section class="section">
        <h2>Stany pola</h2>
        
        <div class="preview">
          <div class="states-grid">
            <ds-field-wrapper fieldId="state-1" label="Default" state="default">
              <input type="text" id="state-1" placeholder="Domyślny stan" />
            </ds-field-wrapper>

            <ds-field-wrapper fieldId="state-2" label="Focused" state="focused">
              <input type="text" id="state-2" placeholder="Stan focusa" />
            </ds-field-wrapper>

            <ds-field-wrapper 
              fieldId="state-3" 
              label="Error" 
              state="error"
              [errors]="[{ key: 'required', message: 'To pole jest wymagane' }]"
            >
              <input type="text" id="state-3" placeholder="Stan błędu" />
            </ds-field-wrapper>

            <ds-field-wrapper fieldId="state-4" label="Disabled" state="disabled">
              <input type="text" id="state-4" placeholder="Stan wyłączony" disabled />
            </ds-field-wrapper>
          </div>
        </div>
      </section>

      <section class="section">
        <h2>Pole z ikonami</h2>
        
        <div class="preview">
          <div class="preview-row">
            <ds-field-wrapper 
              fieldId="icons-1" 
              label="Ikona po lewej"
              [leftIcons]="[{ type: '📧', clickable: false }]"
            >
              <input type="email" id="icons-1" placeholder="email@example.com" />
            </ds-field-wrapper>
          </div>

          <div class="preview-row">
            <ds-field-wrapper 
              fieldId="icons-2" 
              label="Ikona po prawej (klikalna)"
              [rightIcons]="[{ type: '👁', clickable: true }]"
              (iconClick)="onIconClick($event)"
            >
              <input type="password" id="icons-2" placeholder="Hasło..." />
            </ds-field-wrapper>
          </div>

          <div class="preview-row">
            <ds-field-wrapper 
              fieldId="icons-3" 
              label="Obie strony"
              [leftIcons]="[{ type: '🔒', clickable: false }]"
              [rightIcons]="[{ type: '✕', clickable: true }]"
            >
              <input type="text" id="icons-3" placeholder="Z ikonami po obu stronach" />
            </ds-field-wrapper>
          </div>
        </div>
      </section>

      <section class="section">
        <h2>Input Search</h2>
        <p class="section-desc">Gotowy komponent wyszukiwania z walidacją.</p>
        
        <div class="preview">
          <div class="preview-row">
            <ds-input-search
              [control]="searchControl"
              label="Wyszukaj"
              hint="Wpisz frazę i naciśnij Enter"
              placeholder="Szukaj użytkowników..."
              (search)="onSearch($event)"
              (clear)="onClear()"
            />
          </div>

          @if (lastSearchValue()) {
            <div class="search-result">
              Ostatnie wyszukiwanie: <strong>{{ lastSearchValue() }}</strong>
            </div>
          }
        </div>
      </section>

      <section class="section">
        <h2>Input Search z walidacją</h2>
        
        <div class="preview">
          <div class="preview-row">
            <ds-input-search
              [control]="validatedSearchControl"
              label="Wyszukaj (min. 3 znaki)"
              [errorMessages]="{ minlength: 'Wpisz minimum 3 znaki', required: 'Pole wymagane' }"
              placeholder="Wpisz min. 3 znaki..."
              (search)="onValidatedSearch($event)"
            />
          </div>
          <button class="touch-btn" (click)="touchValidatedSearch()">
            Dotknij pole (pokaż błędy)
          </button>
        </div>
      </section>

      <section class="section">
        <h2>API - FieldWrapperComponent</h2>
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
                <td class="prop">fieldId</td>
                <td class="type">string</td>
                <td>required</td>
                <td>ID pola dla label/input</td>
              </tr>
              <tr>
                <td class="prop">label</td>
                <td class="type">string</td>
                <td>''</td>
                <td>Etykieta pola</td>
              </tr>
              <tr>
                <td class="prop">hint</td>
                <td class="type">string</td>
                <td>''</td>
                <td>Tekst pomocniczy</td>
              </tr>
              <tr>
                <td class="prop">showRequiredMarker</td>
                <td class="type">boolean</td>
                <td>false</td>
                <td>Pokazuje gwiazdkę *</td>
              </tr>
              <tr>
                <td class="prop">state</td>
                <td class="type">FieldState</td>
                <td>'default'</td>
                <td>'default' | 'focused' | 'error' | 'disabled'</td>
              </tr>
              <tr>
                <td class="prop">leftIcons</td>
                <td class="type">FieldIcon[]</td>
                <td>[]</td>
                <td>Ikony po lewej stronie</td>
              </tr>
              <tr>
                <td class="prop">rightIcons</td>
                <td class="type">FieldIcon[]</td>
                <td>[]</td>
                <td>Ikony po prawej stronie</td>
              </tr>
              <tr>
                <td class="prop">errors</td>
                <td class="type">FieldError[]</td>
                <td>[]</td>
                <td>Lista błędów walidacji</td>
              </tr>
              <tr>
                <td class="prop output">(iconClick)</td>
                <td class="type">EventEmitter</td>
                <td>-</td>
                <td>Kliknięcie w ikonę</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="section">
        <h2>API - InputSearchComponent</h2>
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
                <td class="prop">control</td>
                <td class="type">FormControl&lt;string | null&gt;</td>
                <td>required</td>
                <td>Reactive form control</td>
              </tr>
              <tr>
                <td class="prop">label</td>
                <td class="type">string</td>
                <td>''</td>
                <td>Etykieta pola</td>
              </tr>
              <tr>
                <td class="prop">placeholder</td>
                <td class="type">string</td>
                <td>'Szukaj...'</td>
                <td>Placeholder</td>
              </tr>
              <tr>
                <td class="prop">showClearButton</td>
                <td class="type">boolean</td>
                <td>true</td>
                <td>Przycisk czyszczenia</td>
              </tr>
              <tr>
                <td class="prop">errorMessages</td>
                <td class="type">Record&lt;string, string&gt;</td>
                <td>Record&lt;string, string&gt;</td>
                <td>Mapowanie błędów na komunikaty</td>
              </tr>
              <tr>
                <td class="prop output">(search)</td>
                <td class="type">EventEmitter&lt;string&gt;</td>
                <td>-</td>
                <td>Wyszukiwanie (Enter/klik)</td>
              </tr>
              <tr>
                <td class="prop output">(clear)</td>
                <td class="type">EventEmitter&lt;void&gt;</td>
                <td>-</td>
                <td>Wyczyszczenie pola</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `,
  styles: `
    .page {
      max-width: 800px;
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
      background: var(--ds-surface);
      border: 1px solid var(--ds-border);
      border-radius: var(--ds-radius-xl);
    }

    .preview-row {
      max-width: 400px;
    }

    .preview-row + .preview-row {
      margin-top: var(--ds-space-lg);
    }

    .states-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: var(--ds-space-lg);
    }

    .search-result {
      margin-top: var(--ds-space-md);
      padding: var(--ds-space-md);
      background: rgba(16, 185, 129, 0.2);
      border-radius: var(--ds-radius-md);
      color: var(--ds-success);
      font-size: 14px;
    }

    .touch-btn {
      margin-top: var(--ds-space-md);
      padding: 8px 16px;
      background: var(--ds-surface-elevated);
      border: 1px solid var(--ds-border);
      border-radius: var(--ds-radius-md);
      color: var(--ds-text);
      font-size: 14px;
      cursor: pointer;
      transition: background 0.2s;
    }

    .touch-btn:hover {
      background: var(--ds-surface);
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
export class FieldPageComponent {
  searchControl = new FormControl('');
  validatedSearchControl = new FormControl('', [Validators.minLength(3)]);
  
  lastSearchValue = signal('');

  onSearch(value: string): void {
    this.lastSearchValue.set(value);
    console.log('Search:', value);
  }

  onClear(): void {
    this.lastSearchValue.set('');
    console.log('Cleared');
  }

  onValidatedSearch(value: string): void {
    console.log('Validated search:', value);
  }

  touchValidatedSearch(): void {
    this.validatedSearchControl.markAsTouched();
  }

  onIconClick(event: { icon: { type: string }; position: string }): void {
    console.log('Icon clicked:', event);
  }
}
