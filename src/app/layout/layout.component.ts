import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../header/header.component';
import { AuthService } from '../services/auth.service';
import { SidebarComponent } from '../sidebar/sidebar.component';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, SidebarComponent],
  template: `
    <app-header />
    @if (session()?.role === 'admin') {
      <app-sidebar />
    }
    <main [class.with-sidebar]="session()?.role === 'admin'">
      <router-outlet />
    </main>
  `,
  styles: `
    main {
      padding: 20px;
    }

    @media (min-width: 769px) {
      .with-sidebar {
        margin-left: 290px;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LayoutComponent {
  readonly session = inject(AuthService).session;
}
