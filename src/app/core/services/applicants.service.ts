import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Applicant {
  id: number;
  full_name: string;
  pin: string;
  phone: string;
  created_at: string;
}

export interface ApplicantResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Applicant[];
}

@Injectable({
  providedIn: 'root',
})
export class ApplicantsService {
  private http = inject(HttpClient);

  private readonly apiUrl = 'https://emola-backend.onrender.com/api/';

  list(): Observable<ApplicantResponse> {
    return this.http.get<ApplicantResponse>(`${this.apiUrl}applicants/`);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}applicants/${id}/`);
  }
}
