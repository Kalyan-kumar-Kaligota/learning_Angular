import { Component, computed, inject, signal } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { SIGNIn_FORM_FIELDS } from 'src/app/global/constants';
import { EmployeeService } from 'src/app/services/employee-service';
import { FormFieldConfigs, LoginRequest } from 'src/app/types';

@Component({
  selector: 'app-sign-in',
  standalone: false,
  templateUrl: './sign-in.html',
  styleUrl: './sign-in.scss',
})
export class SignIn {
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  private readonly employeeService = inject(EmployeeService);

  fieldConfigs = signal<FormFieldConfigs>(SIGNIn_FORM_FIELDS);

  formData = signal<LoginRequest>({
    loginId: '',
    password: ''
  });

  isCheck = signal<boolean>(false);

  readonly isFormValid = computed(() => {
    const data = this.formData();
    return (
      this.isCheck() &&
      data.loginId.trim() &&
      data.password.trim()
    );
  });

  getFieldValue(key?: string): string {
    if (!key) {
      return '';
    }
    return this.formData()[key as keyof LoginRequest];
  }

  updateField(key: string, value: string): void {
    this.formData.update(data => ({ ...data, [key]: value }));
  }

  togglePassword(fieldKey: string): void {
    this.fieldConfigs.update(fields =>
      fields.map(field => field.key === fieldKey ? { ...field, hide: !field.hide } : field));
  }

  onCheckChange(value: boolean): void {
    this.isCheck.set(value);
  }

  resetDetails() {
    this.formData.set({ loginId: '', password: '' })
  }

  private validateForm(): string | null {
    const data = this.formData();
    if (!data.loginId.trim()) { return 'User Name is required'; }
    if (!data.password.trim()) { return 'Password is required'; }
    if (!this.isCheck()) { return 'Please accept Terms and Conditions'; }
    return null;
  }

  logIn(): void {
    console.log("called")
    const validationMessage = this.validateForm();

    if (validationMessage) {
      this.snackBar.open(validationMessage, 'Close', {
        duration: 3000
      });
      return;
    }

    this.employeeService.login(this.formData()).subscribe({
      next: (response) => {
        console.log(response);
        alert("valid credentials");
        this.router.navigate(['/learn']);
      },

      error: (error) => {
        console.error(error);
        alert("Invalid Credentials");
      }
    });
  }

}
