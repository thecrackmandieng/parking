import { Routes } from '@angular/router';
import { adminGuard } from './guards/admin.guard';
import { authGuard } from './guards/auth.guard';
import { LayoutComponent } from './layout/layout.component';
import { ParkingListComponent } from './parking/parking-list/parking-list.component';
import { LoginComponent } from './user/login/login.component';
import { RegisterComponent } from './user/register/register.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'parking', pathMatch: 'full' },
      { path: 'parking', component: ParkingListComponent },
      {
        path: 'reservations',
        loadComponent: () =>
          import('./reservation-management/reservation-management.component').then((m) => m.ReservationManagementComponent)
      },
      {
        path: 'admin',
        canActivate: [adminGuard],
        children: [
          { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
          {
            path: 'dashboard',
            loadComponent: () => import('./admin/dashboard/dashboard.component').then((m) => m.DashboardComponent)
          },
          {
            path: 'parking',
            loadComponent: () =>
              import('./admin/parking-management/parking-management.component').then((m) => m.ParkingManagementComponent)
          },
          {
            path: 'places',
            loadComponent: () =>
              import('./admin/place-management/place-management.component').then((m) => m.PlaceManagementComponent)
          }
        ]
      }
    ]
  },
  { path: '**', redirectTo: '' }
];
