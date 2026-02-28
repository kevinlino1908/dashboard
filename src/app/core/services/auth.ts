import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  login(email: string, password: string): boolean {
    // implementação simples de exemplo que grava um token falso
    if (
      email === 'admin@email.com' &&
      password === '123'
    ) {
      localStorage.setItem('token', 'fake-jwt');
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem('token');
  }

  isLoggedIn(): boolean {
    if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
      return false;
    }
    return !!localStorage.getItem('token');
  }
}
