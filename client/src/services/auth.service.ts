import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private tokenKey = 'token';
  private roleKey = 'role';
  private loginKey = 'isLogin';

  constructor() {}

  // Save token, role, login status
  setLogin(token: string, role: string): void {
    localStorage.setItem(this.tokenKey, token);
    localStorage.setItem(this.roleKey, role);
    localStorage.setItem(this.loginKey, 'true');
  }

  // Retrieve token
  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  // Retrieve role
  getRole(): string | null {
    return localStorage.getItem(this.roleKey);
  }

  // Check login status
  getLoginStatus(): boolean {
    return localStorage.getItem(this.loginKey) === 'true';
  }

  // Logout
  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.roleKey);
    localStorage.removeItem(this.loginKey);
  }
}