import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  IonButton,
  IonContent,
  IonInput,
  ToastController,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, IonContent, IonInput, IonButton],
  templateUrl: './forgot-password.page.html',
  styleUrl: './forgot-password.page.scss',
})
export class ForgotPasswordPage {
  loading = false;

  forgotForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
  });

  constructor(
    private fb: FormBuilder,
    private toastCtrl: ToastController,
    private router: Router,
  ) {}

  get emailInvalid(): boolean {
    const control = this.forgotForm.get('email');
    return !!control && control.invalid && (control.dirty || control.touched);
  }

  async sendResetLink(): Promise<void> {
    if (this.forgotForm.invalid || this.loading) {
      this.forgotForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    const email = String(this.forgotForm.value.email ?? '').trim();

    await new Promise((resolve) => setTimeout(resolve, 1200));

    this.loading = false;

    const toast = await this.toastCtrl.create({
      message: `Reset link sent to ${email}`,
      duration: 2200,
      position: 'bottom',
      color: 'success',
    });

    await toast.present();
    await toast.onDidDismiss();

    await this.router.navigateByUrl('/login');
  }

  async backToLogin(): Promise<void> {
    await this.router.navigateByUrl('/login');
  }
}
