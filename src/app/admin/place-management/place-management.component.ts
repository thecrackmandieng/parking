import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Observable, switchMap } from 'rxjs';
import { Place } from '../../models/parking.models';
import { ParkingService } from '../../services/parking.service';
import { PlaceService } from '../../services/place.service';

@Component({
  selector: 'app-place-management',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './place-management.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PlaceManagementComponent {
  private readonly parkingService = inject(ParkingService);
  private readonly placeService = inject(PlaceService);

  readonly parkings = this.parkingService.parkings;
  readonly places = signal<readonly Place[]>([]);
  readonly error = signal('');
  readonly form = inject(NonNullableFormBuilder).group({
    name: ['', Validators.required],
    parkingId: ['', Validators.required]
  });

  constructor() {
    this.reloadAfter(this.parkingService.load());
  }

  add(): void {
    this.reloadAfter(this.placeService.add(this.form.getRawValue()));
    this.form.controls.name.reset();
  }

  remove(id: string): void {
    this.reloadAfter(this.placeService.remove(id));
  }

  private reloadAfter(action: Observable<unknown>): void {
    this.error.set('');
    action.pipe(switchMap(() => this.placeService.places$)).subscribe({
      next: (places) => this.places.set(places),
      error: () => this.error.set("L'opération a échoué. Réessayez dans un instant.")
    });
  }
}
