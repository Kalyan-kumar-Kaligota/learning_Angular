import { Component, computed, inject, signal } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

import { SIGNUP_FORM_FIELDS } from 'src/app/global/constants';
import { EmployeeService } from 'src/app/services/employee-service';
import { Employee, FormFieldConfigs, SignupForm } from 'src/app/types';

@Component({
  selector: 'app-sign-up',
  standalone: false,
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.scss',
})
export class SignUp {
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  private readonly employeeService = inject(EmployeeService);

  readonly fieldConfigs = signal<FormFieldConfigs>(SIGNUP_FORM_FIELDS);

  readonly formData = signal<SignupForm>({
    name: '', empCode: '', email: '',
    password: '', confirmPassword: ''
  });

  isCheck = signal<boolean>(false);

  readonly isFormValid = computed(() => {
    const data = this.formData();
    return (
      this.isCheck() &&
      data.name.trim() &&
      data.empCode.trim() &&
      data.email.trim() &&
      data.password.trim() &&
      data.confirmPassword.trim() &&
      data.password === data.confirmPassword
    );
  });


  getFieldValue(key: string): string {
    return this.formData()[key as keyof SignupForm];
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

  private validateForm(): string | null {
    const data = this.formData();
    if (!data.name.trim()) { return 'User Name is required'; }
    if (!data.empCode.trim()) { return 'Employee Code is required'; }
    if (!data.email.trim()) { return 'Email is required'; }
    if (!data.password.trim()) { return 'Password is required'; }
    if (!data.confirmPassword.trim()) { return 'Confirm Password is required'; }
    if (data.password !== data.confirmPassword) { return 'Password and Confirm Password must be same'; }
    if (!this.isCheck()) { return 'Please accept Terms and Conditions'; }
    return null;
  }

  createAccount(): void {
    const data = this.formData();
    const validationMessage = this.validateForm();

    if (validationMessage) {
      this.snackBar.open(validationMessage, 'Close', {
        duration: 3000
      });
      return;
    }

    const employee: Employee = {
      name: data.name,
      empCode: data.empCode,
      email: data.email,
      password: data.password,
      designation: 'Trainee',
      domain: 'N/A'
    };

    this.employeeService.createEmployee(employee).subscribe({
      next: (response) => {
        console.log(response);
        this.snackBar.open(
          'Account Created Successfully',
          'Close',
          { duration: 3000 }
        );
        this.router.navigate(['/signin']);
      },

      error: (error) => {
        console.error(error);
        this.snackBar.open(
          'Failed to create account',
          'Close',
          { duration: 3000 }
        );
      }
    });
  }

}
