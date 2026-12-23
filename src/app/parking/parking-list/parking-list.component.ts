import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormControl, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { switchMap } from 'rxjs';
import { Parking } from '../../models/parking.models';
import { ParkingService } from '../../services/parking.service';
import { ReservationService } from '../../services/reservation.service';

@Component({
  selector: 'app-parking-list',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './parking-list.component.html',
  styleUrl: './parking-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ParkingListComponent {
  private readonly parkingService = inject(ParkingService);
  private readonly reservationService = inject(ReservationService);

  readonly search = new FormControl('', { nonNullable: true });
  readonly slot = inject(NonNullableFormBuilder).group({
    startTime: ['', Validators.required],
    endTime: ['', Validators.required]
  });

  readonly selected = signal<Parking | null>(null);
  readonly reserved = signal(false);
  readonly error = signal('');

  private readonly term = toSignal(this.search.valueChanges, { initialValue: '' });

  readonly filteredParkings = computed(() => {
    const term = this.term().trim().toLowerCase();
    return this.parkingService.parkings().filter(({ name, location }) => `${name} ${location}`.toLowerCase().includes(term));
  });

  constructor() {
    this.parkingService.load().pipe(takeUntilDestroyed()).subscribe({
      error: () => this.error.set('Impossible de charger les parkings.')
    });
  }

  open(parking: Parking): void {
    this.slot.reset();
    this.reserved.set(false);
    this.error.set('');
    this.selected.set(parking);
  }

  reserve(parkingId: string): void {
    const { startTime, endTime } = this.slot.getRawValue();
    this.error.set('');

    this.reservationService
      .add({ parkingId, startTime: new Date(startTime).toISOString(), endTime: new Date(endTime).toISOString() })
      .pipe(switchMap(() => {
        this.reserved.set(true);
        return this.parkingService.load();
      }))
      .subscribe({
        error: ({ status }: HttpErrorResponse) => {
          const messages: Record<number, string> = {
            400: 'Créneau invalide : la fin doit être après le début, et dans le futur.',
            409: 'Ce parking est complet sur ce créneau.'
          };
          this.error.set(messages[status] ?? 'Une erreur est survenue. Réessayez dans un instant.');
        }
      });
  }
}
