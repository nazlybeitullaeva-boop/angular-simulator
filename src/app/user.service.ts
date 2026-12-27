import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, catchError, defer, finalize, Observable, of, tap } from 'rxjs';
import { User } from '../interfaces/User';
import { LoaderService } from './loader.service';
import { MessageService } from './message.service';
import { UserApiService } from './user-api.service';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly userApi = inject(UserApiService);
  private readonly loaderService = inject(LoaderService);
  private readonly messageService = inject(MessageService);
  private readonly usersSubject = new BehaviorSubject<readonly User[]>([]);
  private readonly users$ = this.usersSubject.asObservable();

  public setUsers(users: readonly User[]): void {
    this.usersSubject.next(users);
  }

  public getUsers(): Observable<readonly User[]> {
    return this.users$;
  }

  public loadUsers(): Observable<User[]> {
    return defer(() => {
      this.loaderService.showLoader();
      return this.userApi.getUsers();
    }).pipe(
      catchError(() => {
        this.messageService.showError('Не удалось загрузить пользователей');
        return of<User[]>([]);
      }),
      tap(users => this.setUsers(users)),
      finalize(() => this.loaderService.hideLoader()),
    );
  }
}
