import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ChartConfiguration } from 'chart.js';
import { BaseChartDirective, provideCharts, withDefaultRegisterables } from 'ng2-charts';
import { catchError, forkJoin, map, of } from 'rxjs';
import { DashboardService } from '../../services/dashboard.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [BaseChartDirective],
  providers: [provideCharts(withDefaultRegisterables())],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardComponent {
  private readonly dashboard = inject(DashboardService);

  readonly chartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    scales: { y: { beginAtZero: true, ticks: { precision: 0 } } }
  };

  /** undefined : chargement en cours ; null : échec. */
  readonly view = toSignal(
    forkJoin({ stats: this.dashboard.stats$, weekly: this.dashboard.weeklyReservations$ }).pipe(
      map(({ stats, weekly }) => ({
        stats,
        chart: { labels: weekly.labels, datasets: [{ data: weekly.data, label: 'Réservations', borderColor: '#2980b9' }] }
      })),
      catchError(() => of(null))
    )
  );
}
