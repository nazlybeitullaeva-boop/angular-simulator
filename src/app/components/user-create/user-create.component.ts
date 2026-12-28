import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { User } from '../../../interfaces/User';

@Component({
  selector: 'app-user-create',
  imports: [ReactiveFormsModule],
  templateUrl: './user-create.component.html',
  styleUrl: './user-create.component.scss',
})
export class UserCreateComponent {
  @Output() public readonly userCreated = new EventEmitter<User>();

  protected readonly userForm = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/\S/), Validators.minLength(2), Validators.maxLength(100)] }),
    username: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/\S/), Validators.minLength(3), Validators.maxLength(30)] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/\S/), Validators.maxLength(100), Validators.email] }),
    phone: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/\S/), Validators.minLength(10), Validators.maxLength(25)] }),
    website: new FormControl('', { nonNullable: true, validators: [Validators.maxLength(100)] }),
    address: new FormGroup({
      city: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/\S/), Validators.maxLength(50)] }),
      street: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/\S/), Validators.maxLength(100)] }),
      suite: new FormControl('', { nonNullable: true, validators: [Validators.maxLength(50)] }),
      zipcode: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/\S/), Validators.minLength(5), Validators.maxLength(10)] }),
      geo: new FormGroup({
        lat: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/\S/)] }),
        lng: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/\S/)] }),
      }),
    }),
    company: new FormGroup({
      name: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/\S/), Validators.maxLength(50)] }),
      catchPhrase: new FormControl('', { nonNullable: true, validators: [Validators.maxLength(200)] }),
      bs: new FormControl('', { nonNullable: true, validators: [Validators.maxLength(100)] }),
    }),
  });

  protected submit(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    const formValue = this.userForm.getRawValue();
    const user: User = { id: Date.now(), ...formValue };
    this.userCreated.emit(user);
    this.userForm.reset();
  }
}
