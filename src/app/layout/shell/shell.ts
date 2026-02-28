import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { MaterialModule } from '../../shared/material.module';
import { Auth } from '../../core/services/auth';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterModule, MaterialModule],
  templateUrl: './shell.html',
  styleUrl: './shell.css',
})
export class Shell {
  private auth = inject(Auth) as Auth;
  private router = inject(Router);

  logout() {
    this.auth.logout();
    // navigate to login
    this.router.navigate(['/auth']);
  }
}
