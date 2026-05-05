import { CommonModule } from '@angular/common';
import { Component, OnInit, OnDestroy } from '@angular/core';
import {
  IonContent,
  IonIcon,
  NavController,
  Platform,
} from '@ionic/angular/standalone';
import { Subscription } from 'rxjs';

import { addIcons } from 'ionicons';
import { menuOutline, leafOutline, arrowBackOutline } from 'ionicons/icons';

interface Phase {
  key: 'inhale' | 'hold' | 'exhale';
  label: string;
  seconds: number;
}

@Component({
  selector: 'app-breathing',
  standalone: true,
  imports: [CommonModule, IonContent, IonIcon],
  templateUrl: './breathing.page.html',
  styleUrls: ['./breathing.page.scss'],
})
export class BreathingPage implements OnInit, OnDestroy {
  phases: Phase[] = [
    { key: 'inhale', label: 'Inhale...', seconds: 4 },
    { key: 'hold', label: 'Hold...', seconds: 2 },
    { key: 'exhale', label: 'Exhale...', seconds: 6 },
  ];

  phaseIdx = 0;
  phaseTick = 0;
  elapsed = 0;
  circleScale = 0.85;

  private timer: any = null;
  private backButtonSubscription?: Subscription;

  constructor(
    private navCtrl: NavController,
    private platform: Platform,
  ) {
    addIcons({ menuOutline, leafOutline, arrowBackOutline });
  }

  get currentPhase(): Phase {
    return this.phases[this.phaseIdx];
  }

  ngOnInit(): void {
    this.start();

    // Override hardware back button to use same back logic
    this.backButtonSubscription =
      this.platform.backButton.subscribeWithPriority(10, () => {
        this.goBack();
      });
  }

  ngOnDestroy(): void {
    this.stop();
    this.backButtonSubscription?.unsubscribe();
  }

  start(): void {
    this.stop();
    this.timer = setInterval(() => this.tick(), 1000);
  }

  stop(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  tick(): void {
    this.elapsed++;
    this.phaseTick++;

    const current = this.currentPhase;

    if (this.phaseTick >= current.seconds) {
      this.phaseIdx = (this.phaseIdx + 1) % this.phases.length;
      this.phaseTick = 0;
    }

    this.updateScale();
  }

  updateScale(): void {
    const c = this.currentPhase;
    const progress = this.phaseTick / c.seconds;

    if (c.key === 'inhale') {
      this.circleScale = 0.85 + progress * 0.25;
    } else if (c.key === 'exhale') {
      this.circleScale = 1.1 - progress * 0.25;
    } else {
      this.circleScale = 1.1;
    }
  }

  // ✅ FIXED: goes back to previous page (Relax or Home)
  goBack(): void {
    this.navCtrl.back(); // or window.history.back();
  }

  finish(): void {
    this.stop();
    this.elapsed = 0;
    this.phaseIdx = 0;
    this.phaseTick = 0;
    this.circleScale = 0.85;

    setTimeout(() => this.start(), 400);
  }

  formatTime(s: number): string {
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${r.toString().padStart(2, '0')}`;
  }
}
