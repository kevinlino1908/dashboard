import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Users, User } from '../users';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css',
})
export class UserForm implements OnInit {
  form!: FormGroup;
  id?: number;

  constructor(
    private fb: FormBuilder,
    private usersSvc: Users,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
    });

    this.route.queryParamMap.subscribe((params) => {
      const idParam = params.get('id');
      if (idParam) {
        this.id = +idParam;
        this.usersSvc.get(this.id).subscribe((u) => this.form.patchValue(u));
      }
    });
  }

  save() {
    const user: User = this.form.value;
    if (this.id) {
      this.usersSvc.update(this.id, user).subscribe(() => this.router.navigate(['users']));
    } else {
      this.usersSvc.create(user).subscribe(() => this.router.navigate(['users']));
    }
  }

  cancel() {
    this.router.navigate(['users']);
  }
}
