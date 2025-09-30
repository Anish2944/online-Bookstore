import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject } from 'rxjs';
import { AuthResponse } from '../core/user.model';

@Injectable({ providedIn: 'root' })
export class AuthStore {
  private platformId = inject(PLATFORM_ID);
  private readonly storageKey = 'currentUser';
  private userSubject = new BehaviorSubject<AuthResponse | null>(null);

  constructor() {
    this.loadFromStorage();
  }

  user$ = this.userSubject.asObservable();

  get user(): AuthResponse | null {
    return this.userSubject.value;
  }

  setUser(user: AuthResponse) {
    this.userSubject.next(user);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.storageKey, JSON.stringify(user));
    }
  }

  clearUser() {
    this.userSubject.next(null);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(this.storageKey);
    }
  }

  loadFromStorage(): AuthResponse | null {
    if (!isPlatformBrowser(this.platformId)) {
      return null;
    }
    const stored = localStorage.getItem(this.storageKey);
    if (!stored) {
      return null;
    }
    try {
      const parsed = JSON.parse(stored) as AuthResponse;
      this.userSubject.next(parsed);
      return parsed;
    } catch {
      localStorage.removeItem(this.storageKey);
      return null;
    }
  }
}
