import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonBackButton,
  IonContent,
  IonList,
  IonItem,
  IonThumbnail,
  IonLabel,
  IonButton,
  IonIcon,
  ToastController,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { play, pause, chevronBack } from 'ionicons/icons';

interface Story {
  title: string;
  subtitle: string;
  duration: string;
  img: string;
  audio: string;
}

@Component({
  selector: 'app-bedtimestories',
  templateUrl: './bedtimestories.page.html',
  styleUrls: ['./bedtimestories.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonBackButton,
    IonContent,
    IonList,
    IonItem,
    IonThumbnail,
    IonLabel,
    IonButton,
    IonIcon,
  ],
})
export class BedtimeStoriesPage implements OnDestroy {
  stories: Story[] = [
    {
      title: 'Dont Wait to Grow',
      subtitle: 'Tales by Monisha',
      duration: '22 mins',
      img: 'assets/img/dsda.jpg',
      audio: 'assets/audio/dont-wait-to-grow.mp3',
    },
    {
      title: 'How to Be Happy With What You Have',
      subtitle: 'Wisdom of Hope',
      duration: '18 mins',
      img: 'assets/img/moon.jpg',
      audio: 'assets/audio/be-happy.mp3',
    },
    {
      title: '4ways to Cope With Depression',
      subtitle: 'Water art',
      duration: '25 mins',
      img: 'assets/img/river.jpg',
      audio: 'assets/audio/4ways.mp3',
    },
  ];

  playingTitle: string | null = null;
  private audio = new Audio();

  constructor(private toastCtrl: ToastController) {
    addIcons({ play, pause, chevronBack });
    this.audio.preload = 'none';
    this.audio.addEventListener('ended', () => (this.playingTitle = null));
  }

  ngOnDestroy(): void {
    this.audio.pause();
    this.audio.src = '';
  }

  async togglePlay(story: Story): Promise<void> {
    if (this.playingTitle === story.title) {
      this.audio.pause();
      this.playingTitle = null;
      return;
    }

    if (this.audio.src !== story.audio) {
      this.audio.src = story.audio;
    }

    try {
      await this.audio.play();
      this.playingTitle = story.title;

      const t = await this.toastCtrl.create({
        message: `Now playing: ${story.title} 🌙`,
        duration: 1500,
        position: 'top',
      });
      await t.present();
    } catch {
      const t = await this.toastCtrl.create({
        message: `Couldn't play audio`,
        duration: 1500,
        position: 'top',
        color: 'danger',
      });
      await t.present();
    }
  }
}
