import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of } from 'rxjs';
import { RegisterForm } from '../models/register-form.model';
import { environment } from '../../../environments/environment';

type RegisterApiResponse = {
  ok: boolean;
  message: string;
};

@Injectable({
  providedIn: 'root'
})
export class RegisterService {
  private http = inject(HttpClient);

  registerUser(formData: RegisterForm): Observable<{ success: boolean; message: string }> {
    return this.http
      .post<RegisterApiResponse>(`${environment.apiBaseUrl}/api/register`, formData)
      .pipe(
        map(response => ({
          success: response.ok,
          message: response.message,
        })),
        catchError(err => {
          console.error('Registration error:', err);
          const detail = err?.error?.detail;
          return of({
            success: false,
            message:
              typeof detail === 'string'
                ? detail
                : 'Could not connect to the server. Please try again.',
          });
        }),
      );
  }
}
