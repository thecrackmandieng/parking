import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, EMPTY, startWith, Subject, switchMap } from 'rxjs';
import { Reservation } from '../models/parking.models';
import { ReservationService } from '../services/reservation.service';

@Component({
  selector: 'app-reservation-management',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './reservation-management.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReservationManagementComponent {
  private readonly reservationService = inject(ReservationService);
  private readonly refresh = new Subject<void>();

  readonly statusLabels: Readonly<Record<Reservation['status'], string>> = {
    active: 'Active',
    completed: 'Terminée',
    cancelled: 'Annulée'
  };
  readonly error = signal('');
  readonly reservations = toSignal(
    this.refresh.pipe(
      startWith(undefined),
      switchMap(() => this.reservationService.reservations$.pipe(
        catchError(() => {
          this.error.set('Impossible de charger les réservations.');
          return EMPTY;
        })
      ))
    ),
    { initialValue: [] }
  );

  cancel(id: string): void {
    this.error.set('');
    this.reservationService.cancel(id).subscribe({
      next: () => this.refresh.next(),
      error: () => this.error.set("L'annulation a échoué.")
    });
  }
}
