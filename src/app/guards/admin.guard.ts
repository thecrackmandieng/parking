import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/** Confort d'affichage : les droits réels sont vérifiés par l'API. */
export const adminGuard: CanActivateFn = () =>
  inject(AuthService).session()?.role === 'admin' || inject(Router).createUrlTree(['/parking']);
