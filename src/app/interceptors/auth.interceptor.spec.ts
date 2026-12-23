import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, UrlTree } from '@angular/router';
import { adminGuard } from '../guards/admin.guard';
import { Session } from '../models/parking.models';
import { AuthService } from '../services/auth.service';
import { authInterceptor } from './auth.interceptor';

describe('Session', () => {
  const session: Session = { token: 'jeton', role: 'client', prenom: 'Awa', nom: 'Diop' };
  let auth: AuthService;
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(withInterceptors([authInterceptor])), provideHttpClientTesting()]
    });
    auth = TestBed.inject(AuthService);
    http = TestBed.inject(HttpTestingController);
    spyOn(TestBed.inject(Router), 'navigate').and.resolveTo(true);

    auth.login({ email: 'awa@exemple.com', motDePasse: 'motdepasse' }).subscribe();
    http.expectOne('/api/auth/login').flush(session);
  });

  afterEach(() => {
    http.verify();
    localStorage.clear();
  });

  it('envoie le jeton après la connexion', () => {
    TestBed.inject(HttpClient).get('/api/parking').subscribe();
    expect(http.expectOne('/api/parking').request.headers.get('Authorization')).toBe('Bearer jeton');
  });

  it('ferme la session quand l’API refuse le jeton', () => {
    TestBed.inject(HttpClient).get('/api/parking').subscribe({ error: () => undefined });
    http.expectOne('/api/parking').flush({}, { status: 401, statusText: 'Unauthorized' });
    expect(auth.session()).toBeNull();
    expect(localStorage.length).toBe(0);
  });

  it('écarte un client de l’espace administrateur', () => {
    const result = TestBed.runInInjectionContext(() => adminGuard({} as never, {} as never));
    expect(result).toBeInstanceOf(UrlTree);
  });
});
