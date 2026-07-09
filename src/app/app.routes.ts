import { Routes } from '@angular/router';
import { UsersComponent } from './components/users/users';
import { UserProfileComponent } from './components/user-profile/user-profile';
import { UserArticlesComponent } from './components/user-articles/user-articles';

export const routes: Routes = [
  { path: '', redirectTo: 'users', pathMatch: 'full' },
  { path: 'users', component: UsersComponent },
  { path: 'users/:userId', component: UserProfileComponent },
  { path: 'users/:userId/articles', component: UserArticlesComponent }
];
