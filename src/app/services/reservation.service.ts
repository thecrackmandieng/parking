import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { NewReservation, Reservation } from '../models/parking.models';

@Injectable({ providedIn: 'root' })
export class ReservationService {
  private readonly http = inject(HttpClient);

  /** Toutes les réservations pour un administrateur, les siennes pour un client. */
  readonly reservations$ = this.http.get<Reservation[]>('/api/reservation');

  add(reservation: NewReservation): Observable<unknown> {
    return this.http.post('/api/reservation', reservation);
  }

  cancel(id: string): Observable<unknown> {
    return this.http.patch(`/api/reservation/${id}/cancel`, {});
  }
}
