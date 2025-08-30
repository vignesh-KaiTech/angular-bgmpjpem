import { Component, OnInit } from '@angular/core';
import { DataService } from '../services/data.service';
import { CommonModule } from '@angular/common';
import { UserInterface } from '../interfaces/user-interface';

@Component({
  selector: 'app-table',
  standalone: true,        // 👈 for Angular standalone components
  imports: [CommonModule],
  template: `
    <div class="container">
      <div class="header">
        <h1>User Data System</h1>
        <p>Get the data for all users</p>
      </div>

      <div class="card">
        <div class="table-container">

          <!-- Table only shown if no loading/error -->
          <table *ngIf="!loading && !error; else loadingOrError">
            <thead>
              <tr>
                <th>ID</th>
                <th>NAME</th>
                <th>EMAIL</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let user of users" [attr.data-id]="user.id">
                <td>{{ user.id }}</td>
                <td>{{ user.name }}</td>
                <td>{{ user.email }}</td>
              </tr>
            </tbody>
          </table>

          <!-- Loading or Error Template -->
          <ng-template #loadingOrError>
            <div *ngIf="loading" class="loading">
              <p>Loading users...</p>
            </div>
            <div *ngIf="error" class="error">
              <p>{{ error }}</p>
              <button class="btn btn-primary" (click)="loadUsers()">Retry</button>
            </div>
          </ng-template>

        </div>
      </div>
    </div>
  `,
})
export class TableComponent implements OnInit {
  users: UserInterface[] = [];   // 👈 Corrected name
  loading = false;
  error: string | null = null;

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.error = null;

    this.dataService.getUserInterface().subscribe({
      next: (users: UserInterface[]) => {
        this.users = users;
        this.loading = false;
      },
      error: (error: any) => {
        this.error = 'Failed to load user data. Please try again.';
        this.loading = false;
        console.error('Error loading users:', error);
      },
    });
  }
}
