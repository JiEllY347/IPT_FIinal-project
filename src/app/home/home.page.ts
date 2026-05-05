import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { IonContent, IonIcon } from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import {
  arrowBackOutline,
  moonOutline,
  homeOutline,
  bookOutline,
  personOutline,
} from 'ionicons/icons';

interface LatestMood {
  id: string;
  emoji: string;
  label: string;
  note: string;
  date: string;
}

interface Quote {
  content: string;
  author: string;
}

// DummyJSON API response shape
interface ApiQuote {
  quote: string;
  author: string;
}

const LATEST_MOOD_KEY = 'gentlemind.latestMood.v1';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [CommonModule, IonContent, IonIcon, RouterModule],
})
export class HomePage {
  latestMood: LatestMood | null = null;

  quote: Quote = {
    content: 'Loading your daily quote...',
    author: '',
  };

  slideDirection: 'left' | 'right' | '' = '';

  private touchStartX = 0;
  private touchEndX = 0;

  constructor(private http: HttpClient) {
    addIcons({
      arrowBackOutline,
      moonOutline,
      homeOutline,
      bookOutline,
      personOutline,
    });
  }

  ionViewWillEnter(): void {
    this.loadLatestMood();
    this.loadQuoteFromAPI();
  }

  loadQuoteFromAPI(): void {
    const url = `https://dummyjson.com/quotes/random?cache=${Date.now()}`;

    this.http.get<ApiQuote>(url).subscribe({
      next: (res) => {
        this.quote = {
          content: res.quote,
          author: res.author,
        };
      },
      error: (err) => {
        console.log('Quote API failed:', err);

        // fallback quotes (offline safety)
        const fallbackQuotes: Quote[] = [
          {
            content: "Be gentle with yourself. You're doing the best you can.",
            author: 'Gentlemind',
          },
          {
            content: 'Progress, not perfection.',
            author: 'Unknown',
          },
          {
            content: 'You are allowed to rest.',
            author: 'Gentlemind',
          },
        ];

        const random =
          fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];

        this.quote = random;
      },
    });
  }

  loadLatestMood(): void {
    try {
      const raw = localStorage.getItem(LATEST_MOOD_KEY);
      this.latestMood = raw ? (JSON.parse(raw) as LatestMood) : null;
    } catch {
      this.latestMood = null;
    }
  }

  onTouchStart(event: TouchEvent) {
    this.touchStartX = event.changedTouches[0].screenX;
  }

  onTouchEnd(event: TouchEvent) {
    this.touchEndX = event.changedTouches[0].screenX;
    this.handleSwipe();
  }

  private handleSwipe() {
    const deltaX = this.touchStartX - this.touchEndX;
    const threshold = 40;

    if (Math.abs(deltaX) < threshold) return;

    this.slideDirection = deltaX > 0 ? 'left' : 'right';

    // refresh quote on swipe
    this.loadQuoteFromAPI();

    setTimeout(() => {
      this.slideDirection = '';
    }, 260);
  }
}
