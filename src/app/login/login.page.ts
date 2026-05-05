import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, AlertController } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, IonContent],
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage {
  email = '';
  password = '';
  showError = false;

  constructor(
    private router: Router,
    private alertController: AlertController,
  ) {}

  async login() {
    // Trim inputs to check for empty or whitespace-only values
    const trimmedEmail = this.email.trim();
    const trimmedPassword = this.password.trim();

    // Validate that both fields have input
    if (!trimmedEmail || !trimmedPassword) {
      this.showError = true;

      const alert = await this.alertController.create({
        header: 'Login Failed',
        message: 'Please enter both your email and password to log in.',
        buttons: ['OK'],
      });
      await alert.present();
      return;
    }

    // Reset error flag if validation passes
    this.showError = false;

    console.log('Login clicked', trimmedEmail, trimmedPassword);
    // Proceed to home page after successful validation
    this.router.navigate(['/home']);
  }

  signUp() {
    this.router.navigate(['/signup']);
  }

  forgotPassword() {
    this.router.navigate(['/forgot-password']);
  }
}
