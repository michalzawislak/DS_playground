import { Component, input } from '@angular/core';
import { FieldError } from '../field.model';

@Component({
  selector: 'ds-error-message',
  standalone: true,
  templateUrl: './error-message.component.html',
  styleUrl: './error-message.component.scss'
})
export class ErrorMessageComponent {
  validationError = input.required<FieldError>();
}
