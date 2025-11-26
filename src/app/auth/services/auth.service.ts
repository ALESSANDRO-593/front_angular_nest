import { inject, Inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class Auth {

private baseUrl =environment.urlServidor;
private http=inject(HttpClient)

constructor() {}

  loginConNest(credentials: any ){
    return this.http.post<any>(`${this.baseUrl}/auth/login`, credentials);
  }
  registerConNest(datos: any ){
    return this.http.post<any>(`${this.baseUrl}/register`, datos);
  
}}