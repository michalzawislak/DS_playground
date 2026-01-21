import { Component, signal } from '@angular/core';
import { ButtonComponent, ButtonVariant, ButtonSize } from 'components';

@Component({
  selector: 'app-button-page',
  standalone: true,
  imports: [ButtonComponent],
  template: `
    <div class="page">
      <header class="page-header">
        <h1>Button</h1>
        <p>Komponent przycisku z różnymi wariantami, rozmiarami i stanami.</p>
      </header>

      <section class="section">
        <h2>Warianty</h2>
        <div class="preview">
          <div class="preview-content">
            <ds-button variant="primary">Primary</ds-button>
            <ds-button variant="secondary">Secondary</ds-button>
            <ds-button variant="ghost">Ghost</ds-button>
            <ds-button variant="danger">Danger</ds-button>
          </div>
        </div>
        <div class="code">
          <pre><code>&lt;ds-button variant="primary"&gt;Primary&lt;/ds-button&gt;
&lt;ds-button variant="secondary"&gt;Secondary&lt;/ds-button&gt;
&lt;ds-button variant="ghost"&gt;Ghost&lt;/ds-button&gt;
&lt;ds-button variant="danger"&gt;Danger&lt;/ds-button&gt;</code></pre>
        </div>
      </section>

      <section class="section">
        <h2>Rozmiary</h2>
        <div class="preview">
          <div class="preview-content align-center">
            <ds-button size="sm">Small</ds-button>
            <ds-button size="md">Medium</ds-button>
            <ds-button size="lg">Large</ds-button>
          </div>
        </div>
      </section>

      <section class="section">
        <h2>Stany</h2>
        <div class="preview">
          <div class="preview-content">
            <ds-button>Aktywny</ds-button>
            <ds-button [disabled]="true">Disabled</ds-button>
          </div>
        </div>
      </section>

      <section class="section">
        <h2>Full Width</h2>
        <div class="preview">
          <ds-button [fullWidth]="true">Przycisk pełnej szerokości</ds-button>
        </div>
      </section>

      <section class="section">
        <h2>Interaktywny playground</h2>
        <div class="preview">
          <div class="playground">
            <div class="controls">
              <div class="control">
                <label>Wariant</label>
                <select [value]="selectedVariant()" (change)="onVariantChange($event)">
                  <option value="primary">Primary</option>
                  <option value="secondary">Secondary</option>
                  <option value="ghost">Ghost</option>
                  <option value="danger">Danger</option>
                </select>
              </div>
              <div class="control">
                <label>Rozmiar</label>
                <select [value]="selectedSize()" (change)="onSizeChange($event)">
                  <option value="sm">Small</option>
                  <option value="md">Medium</option>
                  <option value="lg">Large</option>
                </select>
              </div>
              <div class="control checkbox">
                <input type="checkbox" id="disabled" [checked]="isDisabled()" (change)="toggleDisabled()" />
                <label for="disabled">Disabled</label>
              </div>
            </div>
            <div class="playground-preview">
              <ds-button 
                [variant]="selectedVariant()" 
                [size]="selectedSize()"
                [disabled]="isDisabled()"
                (clicked)="onButtonClick()"
              >
                Kliknij mnie
              </ds-button>
            </div>
          </div>
          @if (clickCount() > 0) {
            <div class="click-info">
              Przycisk kliknięty {{ clickCount() }} razy
            </div>
          }
        </div>
      </section>

      <section class="section">
        <h2>API</h2>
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
                <td class="prop">variant</td>
                <td class="type">'primary' | 'secondary' | 'ghost' | 'danger'</td>
                <td>'primary'</td>
                <td>Wariant wizualny przycisku</td>
              </tr>
              <tr>
                <td class="prop">size</td>
                <td class="type">'sm' | 'md' | 'lg'</td>
                <td>'md'</td>
                <td>Rozmiar przycisku</td>
              </tr>
              <tr>
                <td class="prop">disabled</td>
                <td class="type">boolean</td>
                <td>false</td>
                <td>Wyłączenie przycisku</td>
              </tr>
              <tr>
                <td class="prop">fullWidth</td>
                <td class="type">boolean</td>
                <td>false</td>
                <td>Pełna szerokość</td>
              </tr>
              <tr>
                <td class="prop output">(clicked)</td>
                <td class="type">EventEmitter&lt;MouseEvent&gt;</td>
                <td>-</td>
                <td>Event kliknięcia</td>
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

    .preview {
      padding: var(--ds-space-lg);
      background: var(--ds-surface);
      border: 1px solid var(--ds-border);
      border-radius: var(--ds-radius-xl);
    }

    .preview-content {
      display: flex;
      flex-wrap: wrap;
      gap: var(--ds-space-md);
    }

    .preview-content.align-center {
      align-items: center;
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
      font-size: 14px;
      color: var(--ds-text);
      white-space: pre-wrap;
    }

    .playground {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--ds-space-lg);
    }

    .controls {
      display: flex;
      flex-direction: column;
      gap: var(--ds-space-md);
    }

    .control {
      display: flex;
      flex-direction: column;
      gap: var(--ds-space-xs);
    }

    .control label {
      font-size: 14px;
      font-weight: 500;
      color: var(--ds-text);
    }

    .control select {
      padding: 8px 12px;
      background: var(--ds-surface-elevated);
      border: 1px solid var(--ds-border);
      border-radius: var(--ds-radius-md);
      color: var(--ds-text);
      font-size: 14px;
    }

    .control.checkbox {
      flex-direction: row;
      align-items: center;
      gap: var(--ds-space-sm);
    }

    .playground-preview {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: var(--ds-space-xl);
      background: var(--ds-background);
      border-radius: var(--ds-radius-md);
    }

    .click-info {
      margin-top: var(--ds-space-md);
      padding: var(--ds-space-md);
      background: rgba(16, 185, 129, 0.2);
      color: var(--ds-success);
      border-radius: var(--ds-radius-md);
      font-size: 14px;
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
export class ButtonPageComponent {
  selectedVariant = signal<ButtonVariant>('primary');
  selectedSize = signal<ButtonSize>('md');
  isDisabled = signal(false);
  clickCount = signal(0);

  onVariantChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.selectedVariant.set(target.value as ButtonVariant);
  }

  onSizeChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.selectedSize.set(target.value as ButtonSize);
  }

  toggleDisabled(): void {
    this.isDisabled.set(!this.isDisabled());
  }

  onButtonClick(): void {
    this.clickCount.update(count => count + 1);
  }
}
