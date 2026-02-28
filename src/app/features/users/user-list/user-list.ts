import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Users, User } from '../users';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList {
  users = signal<User[]>([]);
  filter = signal('');

  constructor(private usersSvc: Users, private router: Router) {
    this.load();
  }

  load() {
    this.usersSvc.list().subscribe((res) => this.users.set(res));
  }

  filtered() {
    const term = this.filter().toLowerCase();
    return this.users().filter(u => u.name.toLowerCase().includes(term) || u.email.toLowerCase().includes(term));
  }

  delete(id?: number) {
    if (id && confirm('Excluir usuário?')) {
      this.usersSvc.delete(id).subscribe(() => this.load());
    }
  }

  edit(id?: number) {
    if (id) {
      this.router.navigate(['users','edit'], { queryParams: { id } });
    }
  }

  create() {
    this.router.navigate(['users','new']);
  }
}
