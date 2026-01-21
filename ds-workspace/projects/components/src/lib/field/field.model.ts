export interface FieldIcon {
  type: string;
  clickable?: boolean;
}

export interface FieldError {
  key: string;
  message?: string;
}

export type FieldState = 'default' | 'disabled' | 'error' | 'focused';
