import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Observable, switchMap } from 'rxjs';
import { ParkingService } from '../../services/parking.service';

@Component({
  selector: 'app-parking-management',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './parking-management.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ParkingManagementComponent {
  private readonly parkingService = inject(ParkingService);

  readonly parkings = this.parkingService.parkings;
  readonly error = signal('');
  readonly form = inject(NonNullableFormBuilder).group({
    name: ['', Validators.required],
    location: ['', Validators.required],
    capacity: [1, [Validators.required, Validators.min(1)]]
  });

  constructor() {
    this.reloadAfter(this.parkingService.load());
  }

  add(): void {
    this.reloadAfter(this.parkingService.add(this.form.getRawValue()));
    this.form.reset();
  }

  remove(id: string): void {
    this.reloadAfter(this.parkingService.remove(id));
  }

  private reloadAfter(action: Observable<unknown>): void {
    this.error.set('');
    action.pipe(switchMap(() => this.parkingService.load())).subscribe({
      error: () => this.error.set("L'opération a échoué. Réessayez dans un instant.")
    });
  }
}
