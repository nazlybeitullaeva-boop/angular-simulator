import { AsyncPipe } from '@angular/common';
import { afterNextRender, Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BehaviorSubject, combineLatest, map, take } from 'rxjs';
import { UserCardComponent } from '../../components/user-card/user-card.component';
import { UserCreateComponent } from '../../components/user-create/user-create.component';
import { UsersFilterComponent } from '../../components/users-filter/users-filter.component';
import { User } from '../../../interfaces/User';
import { UserService } from '../../user.service';

@Component({
  selector: 'app-users',
  imports: [AsyncPipe, UserCardComponent, UserCreateComponent, UsersFilterComponent],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss',
})
export class UsersComponent {
  private readonly userService = inject(UserService);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly users$ = this.userService.getUsers();

  private readonly searchSubject = new BehaviorSubject<string>('');
  protected readonly filteredUsers$ = combineLatest([this.users$, this.searchSubject]).pipe(
    map(([users, search]) => {
      const query = search.trim().toLowerCase();
      return users.filter(user => user.name.trim().toLowerCase().includes(query));
    }),
  );

  protected onSearchChange(value: string): void {
    this.searchSubject.next(value);
  }

  public constructor() {
    afterNextRender(() => {
      this.userService.loadUsers().pipe(takeUntilDestroyed(this.destroyRef)).subscribe();
    });
  }

  protected removeUser(id: number): void {
    this.users$.pipe(take(1)).subscribe(users => {
      this.userService.setUsers(users.filter(user => user.id !== id));
    });
  }

  protected addUser(user: User): void {
    this.users$.pipe(take(1)).subscribe(users => {
      this.userService.setUsers([...users, user]);
    });
  }
}
