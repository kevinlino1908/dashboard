import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { UsersRoutingModule } from './users-routing-module';
import { UserList } from './user-list/user-list';
import { UserForm } from './user-form/user-form';

@NgModule({
  imports: [CommonModule, FormsModule, ReactiveFormsModule, UsersRoutingModule, UserList, UserForm],
})
export class UsersModule {}
