import { Component, importProvidersFrom } from '@angular/core';
import { RouterModule, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { MaterialModule } from './shared/material.module';
import { authInterceptor } from './core/interceptors/auth-interceptor';
import { authGuard } from './core/guards/auth-guard';
import { Shell } from '../app/layout/shell/shell';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule],
  template: '<router-outlet></router-outlet>',
})
export class App {}

export const appConfig = {
  providers: [
    importProvidersFrom(BrowserAnimationsModule, MaterialModule),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideRouter(
      [
        {
          path: '',
          component: Shell,
          canActivate: [authGuard],
          children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            ({
              path: 'dashboard',
              loadChildren: () =>
                import('./features/dashboard/dashboard-module').then(
                  (m) => m.DashboardModule
                ),
              renderMode: 'client',
            } as any),
            ({
              path: 'users',
              loadChildren: () =>
                import('./features/users/users-module').then(
                  (m) => m.UsersModule
                ),
              renderMode: 'client',
            } as any),
          ],
        },
        {
          path: 'auth',
          loadChildren: () =>
            import('./features/auth/auth-module').then((m) => m.AuthModule),
        },
      ],
      withPreloading(PreloadAllModules)
    ),
  ],
};
