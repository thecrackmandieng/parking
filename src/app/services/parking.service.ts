import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { NewParking, Parking } from '../models/parking.models';

@Injectable({ providedIn: 'root' })
export class ParkingService {
  private readonly http = inject(HttpClient);
  private readonly list = signal<readonly Parking[]>([]);

  readonly parkings = this.list.asReadonly();

  load(): Observable<Parking[]> {
    return this.http.get<Parking[]>('/api/parking').pipe(tap((parkings) => this.list.set(parkings)));
  }

  add(parking: NewParking): Observable<unknown> {
    return this.http.post('/api/parking', parking);
  }

  remove(id: string): Observable<unknown> {
    return this.http.delete(`/api/parking/${id}`);
  }
}
