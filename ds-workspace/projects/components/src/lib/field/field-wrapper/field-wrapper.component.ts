import { Component, input, output, computed } from '@angular/core';
import { NgClass } from '@angular/common';
import { FieldIcon, FieldError, FieldState } from '../field.model';
import { ErrorMessageComponent } from '../error-message/error-message.component';

@Component({
  selector: 'ds-field-wrapper',
  standalone: true,
  imports: [NgClass, ErrorMessageComponent],
  templateUrl: './field-wrapper.component.html',
  styleUrl: './field-wrapper.component.scss'
})
export class FieldWrapperComponent {
  fieldId = input.required<string>();
  label = input<string>('');
  hint = input<string>('');
  showRequiredMarker = input<boolean>(false);
  state = input<FieldState>('default');
  leftIcons = input<FieldIcon[]>([]);
  rightIcons = input<FieldIcon[]>([]);
  errors = input<FieldError[]>([]);

  iconClick = output<{ icon: FieldIcon; position: 'left' | 'right' }>();

  protected hasLeftIcons = computed(() => this.leftIcons().length > 0);
  protected hasRightIcons = computed(() => this.rightIcons().length > 0);
  protected showErrors = computed(() => this.state() === 'error' && this.errors().length > 0);

  protected wrapperClasses = computed(() => ({
    'ds-field': true,
    [`ds-field--${this.state()}`]: true,
    'ds-field--has-left-icons': this.hasLeftIcons(),
    'ds-field--has-right-icons': this.hasRightIcons()
  }));

  protected onIconClick(icon: FieldIcon, position: 'left' | 'right'): void {
    if (icon.clickable) {
      this.iconClick.emit({ icon, position });
    }
  }
}
