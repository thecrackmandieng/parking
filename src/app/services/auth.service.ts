import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { Account, Credentials, Session } from '../models/parking.models';

const STORAGE_KEY = 'parking.session';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly currentSession = signal<Session | null>(
    JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null')
  );

  readonly session = this.currentSession.asReadonly();

  login(credentials: Credentials): Observable<Session> {
    return this.http.post<Session>('/api/auth/login', credentials).pipe(
      tap((session) => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
        this.currentSession.set(session);
      })
    );
  }

  register(account: Account): Observable<unknown> {
    return this.http.post('/api/auth/register', account);
  }

  logout(): void {
    localStorage.removeItem(STORAGE_KEY);
    this.currentSession.set(null);
    this.router.navigate(['/login']);
  }
}
