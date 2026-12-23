import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { NewPlace, Place } from '../models/parking.models';

@Injectable({ providedIn: 'root' })
export class PlaceService {
  private readonly http = inject(HttpClient);

  readonly places$ = this.http.get<Place[]>('/api/place');

  add(place: NewPlace): Observable<unknown> {
    return this.http.post('/api/place', place);
  }

  remove(id: string): Observable<unknown> {
    return this.http.delete(`/api/place/${id}`);
  }
}
