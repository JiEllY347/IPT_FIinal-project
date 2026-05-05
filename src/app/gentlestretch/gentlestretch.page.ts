import { Component, OnDestroy } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonButton,
  IonIcon,
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import { leafOutline, menuOutline, arrowBackOutline } from 'ionicons/icons';

interface Exercise {
  name: string;
  duration: number;
  durationLabel: string;
  img: string;
  action: string;
  instruction: string;
}

type StretchScreen = 'intro' | 'session' | 'complete';

@Component({
  selector: 'app-gentlestretch',
  standalone: true,
  templateUrl: './gentlestretch.page.html',
  styleUrls: ['./gentlestretch.page.scss'],
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonButton,
    IonIcon,
  ],
})
export class GentleStretchPage implements OnDestroy {
  screen: StretchScreen = 'intro';

  exercises: Exercise[] = [
    {
      name: 'Neck Rolls',
      duration: 60,
      durationLabel: '1:00 min',
      img: 'assets/img/dda.jpg',
      action: 'Inhale & Rotate...',
      instruction: 'Roll slowly and carefully. Relax your shoulders.',
    },
    {
      name: 'Side Stretch',
      duration: 120,
      durationLabel: '2:00 min',
      img: 'assets/img/s.png',
      action: 'Lean & Breathe...',
      instruction: 'Stretch from your hips. Feel the side of your body.',
    },
    {
      name: 'Forward Fold',
      duration: 120,
      durationLabel: '2:00 min',
      img: 'assets/img/oo.png',
      action: 'Fold & Release...',
      instruction: 'Bend gently forward and let your body relax.',
    },
  ];

  currentIndex = 0;
  remainingSeconds = 0;
  isPaused = false;
  timer: ReturnType<typeof setInterval> | null = null;

  readonly circumference = 2 * Math.PI * 54;

  constructor(private location: Location) {
    addIcons({
      leafOutline,
      menuOutline,
      arrowBackOutline,
    });
  }

  ngOnDestroy(): void {
    this.clearTimer();
  }

  goBack(): void {
    if (this.screen === 'session' || this.screen === 'complete') {
      this.stopSession();
      return;
    }

    this.location.back();
  }

  startStretching(): void {
    this.screen = 'session';
    this.currentIndex = 0;
    this.isPaused = false;
    this.startCurrentExercise();
  }

  startCurrentExercise(): void {
    this.clearTimer();

    this.remainingSeconds = this.currentExercise.duration;

    this.timer = setInterval(() => {
      if (!this.isPaused) {
        this.remainingSeconds--;

        if (this.remainingSeconds <= 0) {
          this.nextStretch();
        }
      }
    }, 1000);
  }

  togglePause(): void {
    this.isPaused = !this.isPaused;
  }

  nextStretch(): void {
    if (this.currentIndex < this.exercises.length - 1) {
      this.currentIndex++;
      this.isPaused = false;
      this.startCurrentExercise();
    } else {
      this.completeSession();
    }
  }

  completeSession(): void {
    this.clearTimer();
    this.screen = 'complete';
  }

  finishSession(): void {
    this.stopSession();
  }

  stopSession(): void {
    this.clearTimer();
    this.screen = 'intro';
    this.currentIndex = 0;
    this.remainingSeconds = 0;
    this.isPaused = false;
  }

  clearTimer(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  get currentExercise(): Exercise {
    return this.exercises[this.currentIndex];
  }

  get formattedTime(): string {
    const minutes = Math.floor(this.remainingSeconds / 60);
    const seconds = this.remainingSeconds % 60;

    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }

  get progressPercent(): number {
    const duration = this.currentExercise.duration;
    const elapsed = duration - this.remainingSeconds;

    return elapsed / duration;
  }

  get circleOffset(): number {
    return this.circumference * (1 - this.progressPercent);
  }

  get totalDurationLabel(): string {
    const totalSeconds = this.exercises.reduce(
      (sum, exercise) => sum + exercise.duration,
      0,
    );

    const minutes = Math.floor(totalSeconds / 60);
    return `${minutes} Minutes`;
  }
}
