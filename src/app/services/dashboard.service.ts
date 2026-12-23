import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { DashboardStats, WeeklyReservations } from '../models/parking.models';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private readonly http = inject(HttpClient);

  readonly stats$ = this.http.get<DashboardStats>('/api/dashboard/stats');
  readonly weeklyReservations$ = this.http.get<WeeklyReservations>('/api/dashboard/weekly-reservations');
}
