import { Injectable } from '@angular/core';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  private users: User[] = [
    { id: 1, name: 'דני כהן', email: 'dani@example.com' },
    { id: 2, name: 'שרה לוי', email: 'sara@example.com' },
    { id: 3, name: 'יוסי מזרחי', email: 'yossi@example.com' },
    { id: 4, name: 'מיכל אברהם', email: 'michal@example.com' }
  ];

  getAll(): User[] {
    return this.users;
  }

  getById(id: number): User | undefined {
    return this.users.find(user => user.id === id);
  }
}