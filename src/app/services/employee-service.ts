import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Employee, LoginRequest, LoginResponse } from '../types';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl = 'http://localhost:8080';

  createEmployee(employee: Employee): Observable<string> {
    return this.http.post(`${this.apiUrl}/firstApp/save`, employee,
      { responseType: 'text' }
    );
  }

  login(request: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/firstApp/login`, request);
  }

}
