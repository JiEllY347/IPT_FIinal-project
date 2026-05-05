import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonButton,
  IonIcon,
  IonContent,
  IonTextarea,
  IonTitle,
  ToastController, // Import ToastController
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { chevronBackOutline } from 'ionicons/icons';
import { Location } from '@angular/common';

@Component({
  selector: 'app-brain-dump',
  standalone: true,
  templateUrl: './brain-dump.page.html',
  styleUrls: ['./brain-dump.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonButton,
    IonIcon,
    IonContent,
    IonTextarea,
    IonTitle,
  ],
})
export class BrainDumpPage {
  thoughts: string = '';

  constructor(
    private location: Location,
    private toastController: ToastController, // Inject ToastController
  ) {
    addIcons({ 'chevron-back': chevronBackOutline });
    this.loadSavedThoughts();
  }

  goBack(): void {
    this.saveThoughts();
    this.location.back();
  }

  async clearMind(): Promise<void> {
    // Clear thoughts without confirmation
    this.thoughts = '';
    localStorage.removeItem('brainDumpThoughts');

    // Show notification
    const toast = await this.toastController.create({
      message: 'Your mind is cleared 🧠✨',
      duration: 2000,
      position: 'bottom',
      color: 'success',
      buttons: [
        {
          text: 'Dismiss',
          role: 'cancel',
        },
      ],
    });
    await toast.present();
  }

  private saveThoughts(): void {
    if (this.thoughts && this.thoughts.trim().length > 0) {
      localStorage.setItem('brainDumpThoughts', this.thoughts);
    } else {
      localStorage.removeItem('brainDumpThoughts');
    }
  }

  private loadSavedThoughts(): void {
    const savedThoughts = localStorage.getItem('brainDumpThoughts');
    if (savedThoughts) {
      this.thoughts = savedThoughts;
    }
  }
}
