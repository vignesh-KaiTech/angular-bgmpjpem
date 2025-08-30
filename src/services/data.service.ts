import { Injectable } from '@angular/core';
import { UserInterface } from '../interfaces/user-interface';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private SampleData: UserInterface[] = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@example.com',
    },
    {
      id: 2,
      name: 'Jackie',
      email: 'Jackie@example.com',
    },
    {
      id: 3,
      name: 'Lucky',
      email: 'Lucky@example.com',
    },
  ];

  constructor(private http: HttpClient) {}

  getUserInterface(): Observable<UserInterface[]> {
    return of(this.SampleData).pipe(delay(2000));
  }

  getUserInterfacebyId(id: number): Observable<UserInterface | undefined> {
    const UserInterface = this.SampleData.find((u) => u.id === id);
    return of(UserInterface).pipe(delay(500));
  }

  loadUserInterface(): Observable<UserInterface[]> {
    return this.http.get<UserInterface[]>(
      'https://jsonplaceholder.typicode.com/users'
    );
  }
}
