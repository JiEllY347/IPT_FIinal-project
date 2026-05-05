import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonBackButton,
  IonButtons,
  IonButton,
  IonContent,
  IonHeader,
  IonIcon,
  IonInput,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import {
  cameraOutline,
  chevronBackOutline,
  createOutline,
  closeOutline,
  happyOutline,
  heartOutline,
} from 'ionicons/icons';

type ListKey = 'goals' | 'loves';

@Component({
  selector: 'app-aboutme',
  standalone: true,
  templateUrl: './aboutme.page.html',
  styleUrls: ['./aboutme.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonBackButton,
    IonContent,
    IonButton,
    IonIcon,
    IonInput,
  ],
})
export class AboutMePage {
  aboutText = `I'am hard headed`;
  editingAbout = false;
  aboutDraft = '';

  avatarSrc: string | null = null;

  goals: string[] = [];
  loves: string[] = [];

  newGoal = '';
  newLove = '';

  constructor(private router: Router) {
    addIcons({
      chevronBackOutline,
      cameraOutline,
      createOutline,
      closeOutline,
      happyOutline,
      heartOutline,
    });

    this.goals = this.load('goals', [
      'Be more mindful',
      'Practice gratitude daily',
    ]);
    this.loves = this.load('loves', ['Reading', 'Nature walks', 'Music']);
  }

  goBack() {
    this.router.navigateByUrl('/activities');
  }

  startEditAbout() {
    this.aboutDraft = this.aboutText;
    this.editingAbout = true;
  }

  saveAbout() {
    const value = this.aboutDraft.trim();
    if (value) {
      this.aboutText = value;
    }
    this.editingAbout = false;
  }

  cancelAbout() {
    this.editingAbout = false;
  }

  onAvatarChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      this.avatarSrc = String(reader.result);
    };
    reader.readAsDataURL(file);
  }

  addItem(key: ListKey) {
    if (key === 'goals') {
      const value = this.newGoal.trim();
      if (!value) return;
      this.goals = [...this.goals, value];
      this.save('goals', this.goals);
      this.newGoal = '';
    } else {
      const value = this.newLove.trim();
      if (!value) return;
      this.loves = [...this.loves, value];
      this.save('loves', this.loves);
      this.newLove = '';
    }
  }

  removeItem(key: ListKey, index: number) {
    if (key === 'goals') {
      this.goals = this.goals.filter((_, i) => i !== index);
      this.save('goals', this.goals);
    } else {
      this.loves = this.loves.filter((_, i) => i !== index);
      this.save('loves', this.loves);
    }
  }

  private load(key: ListKey, fallback: string[]): string[] {
    const saved = localStorage.getItem(`gentlemind.${key}`);
    if (!saved) return fallback;

    try {
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : fallback;
    } catch {
      return fallback;
    }
  }

  private save(key: ListKey, items: string[]) {
    localStorage.setItem(`gentlemind.${key}`, JSON.stringify(items));
  }
}
