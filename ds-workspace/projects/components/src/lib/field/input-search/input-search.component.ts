import { Component, input, output, signal, computed } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { FieldWrapperComponent } from '../field-wrapper/field-wrapper.component';
import { FieldIcon, FieldError, FieldState } from '../field.model';

@Component({
  selector: 'ds-input-search',
  standalone: true,
  imports: [FieldWrapperComponent, ReactiveFormsModule],
  templateUrl: './input-search.component.html',
  styleUrl: './input-search.component.scss'
})
export class InputSearchComponent {
  control = input.required<FormControl<string | null>>();
  fieldId = input<string>(`search-${crypto.randomUUID().slice(0, 8)}`);
  label = input<string>('');
  hint = input<string>('');
  placeholder = input<string>('Szukaj...');
  showClearButton = input<boolean>(true);
  errorMessages = input<Record<string, string>>({
    required: 'To pole jest wymagane',
    minlength: 'Wpisz więcej znaków'
  });

  search = output<string>();
  clear = output<void>();

  protected isFocused = signal(false);
  protected currentErrors = signal<FieldError[]>([]);

  protected readonly searchIcon: FieldIcon = { type: '🔍', clickable: true };

  protected rightIcons = computed<FieldIcon[]>(() => {
    const ctrl = this.control();
    const value = ctrl.value;
    const hasValue = value !== null && value.length > 0;

    if (this.showClearButton() && hasValue && !ctrl.disabled) {
      return [{ type: '✕', clickable: true }];
    }
    return [];
  });

  protected fieldState = computed<FieldState>(() => {
    const ctrl = this.control();
    if (ctrl.disabled) return 'disabled';
    if (this.currentErrors().length > 0) return 'error';
    if (this.isFocused()) return 'focused';
    return 'default';
  });

  protected onFocus(): void {
    this.isFocused.set(true);
  }

  protected onBlur(): void {
    this.isFocused.set(false);
    this.control().markAsTouched();
    this.updateErrors();
  }

  private updateErrors(): void {
    const ctrl = this.control();
    if (!ctrl.errors) {
      this.currentErrors.set([]);
      return;
    }

    const messages = this.errorMessages();
    const errors = Object.keys(ctrl.errors).map(key => ({
      key,
      message: messages[key] ?? `Błąd: ${key}`
    }));
    this.currentErrors.set(errors);
  }

  protected onSearch(): void {
    this.search.emit(this.control().value ?? '');
  }

  protected handleIconClick(event: { icon: FieldIcon; position: 'left' | 'right' }): void {
    if (event.icon.type === '🔍') {
      this.onSearch();
    }
    if (event.icon.type === '✕') {
      this.control().reset('');
      this.currentErrors.set([]);
      this.clear.emit();
    }
  }
}
