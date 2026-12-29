import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, catchError, defer, finalize, Observable, of, tap } from 'rxjs';
import { User } from '../interfaces/User';
import { LoaderService } from './loader.service';
import { LocalStorageService } from './local-storage.service';
import { MessageService } from './message.service';
import { UserApiService } from './user-api.service';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly userApi = inject(UserApiService);
  private readonly loaderService = inject(LoaderService);
  private readonly messageService = inject(MessageService);
  private readonly localStorageService = inject(LocalStorageService);
  private readonly storageKey = 'users';
  private readonly usersSubject = new BehaviorSubject<readonly User[]>([]);
  private readonly users$ = this.usersSubject.asObservable();

  public setUsers(users: readonly User[]): void {
    this.usersSubject.next(users);
    this.localStorageService.set(this.storageKey, users);
  }

  public getUsers(): Observable<readonly User[]> {
    return this.users$;
  }

  public loadUsers(): Observable<User[]> {
    return defer(() => {
      const cachedUsers = this.localStorageService.get<User[]>(this.storageKey);

      if (Array.isArray(cachedUsers)) {
        this.usersSubject.next(cachedUsers);
        return of(cachedUsers);
      }

      this.loaderService.showLoader();
      return this.userApi.getUsers().pipe(
        tap(users => this.setUsers(users)),
        catchError(() => {
          this.messageService.showError('Не удалось загрузить пользователей');
          return of<User[]>([]);
        }),
        finalize(() => this.loaderService.hideLoader()),
      );
    });
  }
}
