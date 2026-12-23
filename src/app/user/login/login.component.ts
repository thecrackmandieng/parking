import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly error = signal('');
  readonly form = inject(NonNullableFormBuilder).group({
    email: ['', [Validators.required, Validators.email]],
    motDePasse: ['', Validators.required]
  });

  submit(): void {
    this.error.set('');
    this.auth.login(this.form.getRawValue()).subscribe({
      next: ({ role }) => this.router.navigate([role === 'admin' ? '/admin' : '/parking']),
      error: ({ status }: HttpErrorResponse) =>
        this.error.set(status === 401 ? 'E-mail ou mot de passe incorrect.' : 'Connexion impossible. Réessayez dans un instant.')
    });
  }
}
