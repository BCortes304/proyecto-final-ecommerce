// src/app/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:4000/api/usuarios'; // Cambia la URL si tu backend está en otro lugar

  constructor(private http: HttpClient) { }

  loginAndBuy(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, data);
  }
}