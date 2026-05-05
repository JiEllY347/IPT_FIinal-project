import { Component, OnDestroy } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { IonContent, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { chevronBack } from 'ionicons/icons';

@Component({
  selector: 'app-focus-timer',
  standalone: true,
  imports: [CommonModule, IonContent, IonIcon],
  templateUrl: './focus-timer.page.html',
  styleUrls: ['./focus-timer.page.scss'],
})
export class FocusTimerPage implements OnDestroy {
  readonly presets = [15, 25, 45, 60] as const;

  readonly size = 240;
  readonly stroke = 14;
  readonly radius = (this.size - this.stroke) / 2;
  readonly circumference = 2 * Math.PI * this.radius;

  selected = 25;
  remaining = 25 * 60;
  running = false;

  private intervalId: ReturnType<typeof setInterval> | null = null;

  constructor(private location: Location) {
    addIcons({ chevronBack });
  }

  get total(): number {
    return this.selected * 60;
  }

  get progress(): number {
    return this.total > 0 ? (this.total - this.remaining) / this.total : 0;
  }

  get dashOffset(): number {
    return this.circumference * (1 - this.progress);
  }

  get timeLabel(): string {
    const m = Math.floor(this.remaining / 60);
    const s = this.remaining % 60;
    return `${this.pad(m)}:${this.pad(s)}`;
  }

  selectPreset(m: number): void {
    this.selected = m;
    this.remaining = m * 60;
    this.stopInterval();
    this.running = false;
  }

  start(): void {
    if (this.running) return;
    if (this.remaining === 0) this.remaining = this.selected * 60;

    this.running = true;
    this.intervalId = setInterval(() => {
      if (this.remaining <= 1) {
        this.remaining = 0;
        this.running = false;
        this.stopInterval();
        return;
      }
      this.remaining -= 1;
    }, 1000);
  }

  pause(): void {
    this.running = false;
    this.stopInterval();
  }

  goBack(): void {
    this.location.back();
  }

  ngOnDestroy(): void {
    this.stopInterval();
  }

  private stopInterval(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  private pad(n: number): string {
    return n.toString().padStart(2, '0');
  }
}
