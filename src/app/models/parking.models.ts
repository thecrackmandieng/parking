export interface Session {
  readonly token: string;
  readonly role: 'admin' | 'client';
  readonly prenom: string;
  readonly nom: string;
}

export interface Credentials {
  readonly email: string;
  readonly motDePasse: string;
}

export interface Account extends Credentials {
  readonly nom: string;
  readonly prenom: string;
  readonly adresse: string;
}

export interface NewParking {
  readonly name: string;
  readonly location: string;
  readonly capacity: number;
}

export interface Parking extends NewParking {
  readonly _id: string;
  readonly availableSpots: number;
  readonly image: string | null;
}

export interface NewPlace {
  readonly name: string;
  readonly parkingId: string;
}

/** `parkingId` contient le parking complet, ou null si le parking a été supprimé. */
export interface Place {
  readonly _id: string;
  readonly name: string;
  readonly isOccupied: boolean;
  readonly parkingId: Pick<Parking, '_id' | 'name'> | null;
}

export interface NewReservation {
  readonly parkingId: string;
  readonly startTime: string;
  readonly endTime: string;
}

export interface Reservation {
  readonly _id: string;
  readonly user: { readonly nom: string; readonly prenom: string } | null;
  readonly parking: Pick<Parking, '_id' | 'name'> | null;
  readonly startTime: string;
  readonly endTime: string;
  readonly status: 'active' | 'completed' | 'cancelled';
}

export interface DashboardStats {
  readonly numberOfReservations: number;
  readonly numberOfParkings: number;
  readonly availableSpots: number;
}

export interface WeeklyReservations {
  readonly labels: string[];
  readonly data: number[];
}
