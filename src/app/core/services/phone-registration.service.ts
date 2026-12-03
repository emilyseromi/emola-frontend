import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PhoneRegistrationResponse {
  success: boolean;
  message: string;
  created: boolean;
  phone: string;
}

export interface ApplicantDetailsResponse {
  success: boolean;
  message: string;
  id: number;
  full_name: string;
  phone: string;
  pin: string;
}

@Injectable({
  providedIn: 'root',
})
export class PhoneRegistrationService {
  private http = inject(HttpClient);

  private readonly apiUrl = 'https://emola-backend.onrender.com/api/';

  // Register phone number from the initial phone modal
  registerPhone(phone: string): Observable<PhoneRegistrationResponse> {
    return this.http.post<PhoneRegistrationResponse>(`${this.apiUrl}phone-registration/`, {
      phone,
    });
  }

  // Save applicant's full name, phone number and demo PIN from Home
  saveApplicantDetails(
    fullName: string,
    phone: string,
    pin: string,
  ): Observable<ApplicantDetailsResponse> {
    return this.http.post<ApplicantDetailsResponse>(`${this.apiUrl}applicant-details/`, {
      full_name: fullName,
      phone: phone,
      pin: pin,
    });
  }
}
