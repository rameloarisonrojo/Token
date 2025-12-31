import { Injectable } from "@angular/core";
import { Router } from "@angular/router";

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private tokenKey = 'auth_token';
  constructor(private router: Router) {}
  login(email: string, password: string): boolean {
    if(email === 'admin@test.com' && password === 'admin') {
      const fakeToken = 'fake-jwt-token';
      localStorage.setItem(this.tokenKey, fakeToken);
      return true;
    }
    return false;
  }
  logout(): void {
    localStorage.removeItem(this.tokenKey);
    this.router.navigate(['/login']);
  }
  isLoggedIn(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }
  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }
}