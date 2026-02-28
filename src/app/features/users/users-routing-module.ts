import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserList } from './user-list/user-list';
import { UserForm } from './user-form/user-form';

const routes: Routes = [
  ({ path: '', component: UserList, renderMode: 'client' } as any),
  ({ path: 'new', component: UserForm, renderMode: 'client' } as any),
  ({
    path: 'edit',
    component: UserForm,
    renderMode: 'client',
  } as any),
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UsersRoutingModule {}
