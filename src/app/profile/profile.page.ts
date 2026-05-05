import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonIcon } from '@ionic/angular/standalone';
import { Router, RouterModule } from '@angular/router';
import { AlertController } from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  chevronBackOutline,
  chevronForwardOutline,
  colorPaletteOutline,
  informationCircleOutline,
  helpCircleOutline,
  logOutOutline,
  homeOutline,
  bookOutline,
  flowerOutline,
  personOutline,
  closeOutline,
} from 'ionicons/icons';

import { ThemeService } from '../services/theme.service';

interface MenuItem {
  icon: string;
  label: string;
  action: string;
}

interface LatestMood {
  id: string;
  emoji: string;
  label: string;
  note: string;
  date: string;
}

const LATEST_MOOD_KEY = 'gentlemind.latestMood.v1';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, IonContent, IonIcon, RouterModule],
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
})
export class ProfilePage {
  latestMood: LatestMood | null = null;
  moodEmoji = '😊';
  showThemeOptions = false;

  user = {
    name: 'Jielly Abao',
    mood: 'Calm',
    quote: 'I am at peace with myself.',
  };

  reminder = 'Pause, breathe, and take things one step at a time.';

  menu: MenuItem[] = [
    { icon: 'color-palette-outline', label: 'App Theme', action: 'theme' },
    {
      icon: 'information-circle-outline',
      label: 'About Gentle Mind',
      action: 'about',
    },
    { icon: 'log-out-outline', label: 'Log out', action: 'logout' },
  ];

  constructor(
    public themeService: ThemeService,
    private router: Router,
    private alertController: AlertController,
  ) {
    addIcons({
      chevronBackOutline,
      chevronForwardOutline,
      colorPaletteOutline,
      informationCircleOutline,
      helpCircleOutline,
      logOutOutline,
      homeOutline,
      bookOutline,
      flowerOutline,
      personOutline,
      closeOutline,
    });
  }

  ionViewWillEnter(): void {
    this.loadLatestMood();
  }

  private loadLatestMood(): void {
    try {
      const raw = localStorage.getItem(LATEST_MOOD_KEY);
      if (raw) {
        this.latestMood = JSON.parse(raw) as LatestMood;
        this.user.mood = this.latestMood.label;
        this.moodEmoji = this.latestMood.emoji;
      } else {
        this.resetMood();
      }
    } catch {
      this.resetMood();
    }
  }

  private resetMood(): void {
    this.latestMood = null;
    this.user.mood = 'Calm';
    this.moodEmoji = '😊';
  }

  get currentThemeLabel(): string {
    return this.themeService.isDark() ? 'Dark mode' : 'Light mode';
  }

  onMenuClick(item: MenuItem): void {
    switch (item.action) {
      case 'theme':
        this.showThemeOptions = !this.showThemeOptions;
        break;

      case 'about':
        this.showThemeOptions = false;
        this.router.navigateByUrl('/aboutus', { replaceUrl: true });
        break;

      case 'help':
        this.showThemeOptions = false;
        this.router.navigateByUrl('/help', { replaceUrl: true });
        break;

      case 'logout':
        this.confirmLogout();
        break;

      default:
        console.log('Menu clicked:', item.action);
    }
  }

  setTheme(mode: 'dark' | 'light'): void {
    this.themeService.setTheme(mode);
    this.showThemeOptions = false;
  }

  private async confirmLogout(): Promise<void> {
    const alert = await this.alertController.create({
      header: 'Log out',
      message: 'Are you sure you want to log out?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'Yes, log out',
          role: 'confirm',
          handler: () => {
            this.doLogout();
          },
        },
      ],
    });

    await alert.present();
  }

  // actual logout logic
  private doLogout(): void {
    localStorage.clear();
    sessionStorage.clear();
    this.showThemeOptions = false;

    this.router.navigateByUrl('/login', { replaceUrl: true }).catch(() => {
      window.location.replace('/login');
    });
  }
}
