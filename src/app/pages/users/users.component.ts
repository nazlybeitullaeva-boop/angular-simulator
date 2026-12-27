import { AsyncPipe } from '@angular/common';
import { afterNextRender, Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { UserService } from '../../user.service';

@Component({
  selector: 'app-users',
  imports: [AsyncPipe],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss',
})
export class UsersComponent {
  private readonly userService = inject(UserService);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly users$ = this.userService.getUsers();

  public constructor() {
    afterNextRender(() => {
      this.userService.loadUsers().pipe(takeUntilDestroyed(this.destroyRef)).subscribe();
    });
  }
}
