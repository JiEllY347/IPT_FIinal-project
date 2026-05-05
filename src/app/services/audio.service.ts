import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AudioService {
  private audio: HTMLAudioElement | null = null;
  private currentSrc: string | null = null;

  isPlaying = false;

  play(src: string): void {
    if (!this.audio) {
      this.audio = new Audio();
      this.audio.loop = true;
    }

    // toggle same track
    if (this.currentSrc === src) {
      if (this.audio.paused) {
        this.audio.play();
        this.isPlaying = true;
      } else {
        this.audio.pause();
        this.isPlaying = false;
      }
      return;
    }

    // switch track
    this.audio.pause();
    this.audio.currentTime = 0;

    this.audio.src = src;
    this.audio.load();

    this.currentSrc = src;

    this.audio.play().then(() => {
      this.isPlaying = true;
    });
  }

  pause(): void {
    if (this.audio) {
      this.audio.pause();
      this.isPlaying = false;
    }
  }

  getState() {
    return {
      src: this.currentSrc,
      playing: this.isPlaying,
    };
  }
}