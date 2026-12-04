import { Component, OnInit, inject, signal } from '@angular/core';
import { User, UserService } from '../../services/user.service';
import { finalize } from 'rxjs';
import { HeavyChartComponent } from '../heavy-chart/heavy-chart';

@Component({
  selector: 'app-user-list',
  imports: [HeavyChartComponent],
  templateUrl: './user-list.html',
})
export class UserListComponent implements OnInit {
  private userService = inject(UserService);

  users = signal<User[]>([]);
  isLoading = signal(false);
  showChart = signal(false);

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.isLoading.set(true);
    this.userService
      .getUsers()
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (data) => {
          this.users.set(data);
          this.isLoading.set(false);
        },
        error: (err) => {
          console.error('Failed to load users:', err);
          this.isLoading.set(false);
        },
        complete: () => {
          this.isLoading.set(false);
        },
      });
  }

  addUser(): void {
    this.isLoading.set(true);
    const newUser: User = { name: 'ABC', email: 'abc@mail.com' };
    this.userService
      .createUser(newUser)
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (createdUser) => {
          this.users.update((current) => [...current, createdUser]);
        },
        error: (err) => console.error('Failed to create user: ', err),
        complete: () => {
          this.isLoading.set(false);
        },
      });
  }
}
