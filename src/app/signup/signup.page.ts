import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import {
  IonContent,
  IonItem,
  IonIcon,
  IonInput,
  IonButton,
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import { person, mail, lockClosed } from 'ionicons/icons';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonItem,
    IonIcon,
    IonInput,
    IonButton,
  ],
  templateUrl: './signup.page.html',
  styleUrls: ['./signup.page.scss'],
})
export class SignupPage {
  form = {
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  };

  showEmptyFieldsError = false;
  showPasswordMismatchError = false;

  constructor(private router: Router) {
    addIcons({ person, mail, lockClosed });
  }

  // Computed property to check if all fields are non-empty and passwords match
  get isFormValid(): boolean {
    const allFieldsFilled =
      !!this.form.fullName.trim() &&
      !!this.form.email.trim() &&
      !!this.form.password &&
      !!this.form.confirmPassword;

    const passwordsMatch = this.form.password === this.form.confirmPassword;

    return allFieldsFilled && passwordsMatch;
  }

  // Triggered on any input change to update error visibility
  onInputChange(): void {
    const allFieldsFilled =
      !!this.form.fullName.trim() &&
      !!this.form.email.trim() &&
      !!this.form.password &&
      !!this.form.confirmPassword;

    this.showEmptyFieldsError = !allFieldsFilled;
    this.showPasswordMismatchError =
      allFieldsFilled && this.form.password !== this.form.confirmPassword;
  }

  createAccount(): void {
    // Additional defensive check
    if (!this.isFormValid) {
      this.onInputChange(); // ensure errors are shown
      return;
    }

    console.log('Account created:', {
      fullName: this.form.fullName,
      email: this.form.email,
      password: this.form.password,
    });

    // Show success message or navigate
    alert('Account created successfully!');
    this.router.navigate(['/login']);
  }

  goToLogin(): void {
    this.router.navigate(['/login']);
  }
}
