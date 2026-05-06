import { CommonModule } from '@angular/common';
import { Component, OnDestroy } from '@angular/core';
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

interface ApiQuote {
  quote: string;
  author: string;
}

const LATEST_MOOD_KEY = 'gentlemind.latestMood.v1';

// ── Built-in quote bank (no network needed) ──────────────────────────
const QUOTE_BANK: Quote[] = [
  {
    content: "Be gentle with yourself. You're doing the best you can.",
    author: 'Gentlemind',
  },
  { content: 'Progress, not perfection.', author: 'Unknown' },
  { content: 'You are allowed to rest.', author: 'Gentlemind' },
  {
    content: 'Small steps every day lead to big changes.',
    author: 'Gentlemind',
  },
  { content: 'Your mental health is a priority.', author: 'Gentlemind' },
  {
    content: "You don't have to be positive all the time.",
    author: 'Lori Deschene',
  },
  {
    content:
      'Almost everything will work again if you unplug it for a few minutes.',
    author: 'Anne Lamott',
  },
  { content: 'You are enough, just as you are.', author: 'Megan Markle' },
  { content: "Breathe. You're going to be okay.", author: 'Unknown' },
  {
    content: "Rest when you're weary. Refresh and renew yourself.",
    author: 'Gentlemind',
  },
  { content: 'Healing is not linear.', author: 'PB & J' },
  { content: "It's okay to not be okay.", author: 'Kulot' },
  { content: 'Take it one day at a time.', author: 'Jielly' },
  { content: 'You are worthy of peace.', author: 'Gentlemind' },
  {
    content:
      'Caring for yourself is not self-indulgence, it is self-preservation.',
    author: 'Audre Lorde',
  },
  {
    content: 'In the middle of difficulty lies opportunity.',
    author: 'Albert Einstein',
  },
  {
    content: 'You have survived 100% of your worst days so far.',
    author: 'Kulot',
  },
  {
    content: 'The present moment is the only moment available to us.',
    author: 'Thich Nhat Hanh',
  },
  {
    content:
      'Happiness is not something ready-made. It comes from your own actions.',
    author: 'Dalai Lama',
  },
  {
    content: 'Be patient with yourself. Self-growth is tender.',
    author: 'Stephen Covey',
  },
];

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [CommonModule, IonContent, IonIcon, RouterModule],
})
export class HomePage implements OnDestroy {
  latestMood: LatestMood | null = null;

  quote: Quote = QUOTE_BANK[0];
  slideDirection: 'left' | 'right' | '' = '';
  isAnimating = false;

  private touchStartX = 0;
  private touchEndX = 0;
  private autoScrollInterval: any = null;
  private autoScrollDirection: 'left' | 'right' = 'left';

  // Shuffled rotation — no repeated API calls
  private rotationList: Quote[] = [];
  private rotationIndex = 0;

  constructor(private http: HttpClient) {
    addIcons({
      arrowBackOutline,
      moonOutline,
      homeOutline,
      bookOutline,
      personOutline,
    });
    this.buildRotation();
  }

  ionViewWillEnter(): void {
    this.loadLatestMood();
    this.quote = this.rotationList[this.rotationIndex];
    this.startAutoScroll();
    this.tryFetchOneFromApi(); // single background call — no burst
  }

  ionViewWillLeave(): void {
    this.stopAutoScroll();
  }

  ngOnDestroy(): void {
    this.stopAutoScroll();
  }

  // ── Rotation helpers ─────────────────────────────────────────────

  private buildRotation(): void {
    // Shuffle a copy of the quote bank so order is random each session
    this.rotationList = [...QUOTE_BANK].sort(() => Math.random() - 0.5);
    this.rotationIndex = 0;
  }

  private nextQuoteFromRotation(): Quote {
    this.rotationIndex = (this.rotationIndex + 1) % this.rotationList.length;
    return this.rotationList[this.rotationIndex];
  }

  /**
   * Fire ONE API request in the background after the view is loaded.
   * If it succeeds, inject the result into the rotation list.
   * A single fetch cannot cause a 429 or CORS burst.
   */
  private tryFetchOneFromApi(): void {
    const url = 'https://dummyjson.com/quotes/random';
    this.http.get<ApiQuote>(url).subscribe({
      next: (res) => {
        if (res?.quote && res?.author) {
          // Add the fresh API quote right after the current index
          const fresh: Quote = { content: res.quote, author: res.author };
          this.rotationList.splice(this.rotationIndex + 1, 0, fresh);
        }
      },
      error: () => {
        // Silently ignore — we have the local bank as backup
      },
    });
  }

  // ── Auto-scroll ──────────────────────────────────────────────────

  private startAutoScroll(): void {
    this.stopAutoScroll();
    this.autoScrollInterval = setInterval(() => {
      this.triggerSlide(this.autoScrollDirection);
      this.autoScrollDirection =
        this.autoScrollDirection === 'left' ? 'right' : 'left';
    }, 5000);
  }

  private stopAutoScroll(): void {
    if (this.autoScrollInterval) {
      clearInterval(this.autoScrollInterval);
      this.autoScrollInterval = null;
    }
  }

  private triggerSlide(direction: 'left' | 'right'): void {
    if (this.isAnimating) return;
    this.isAnimating = true;

    this.slideDirection = direction;

    setTimeout(() => {
      this.quote = this.nextQuoteFromRotation();
      this.slideDirection = '';
      setTimeout(() => {
        this.isAnimating = false;
      }, 50);
    }, 350);
  }

  // ── Touch / swipe ────────────────────────────────────────────────

  onTouchStart(event: TouchEvent): void {
    this.touchStartX = event.changedTouches[0].screenX;
  }

  onTouchEnd(event: TouchEvent): void {
    this.touchEndX = event.changedTouches[0].screenX;
    this.handleSwipe();
  }

  private handleSwipe(): void {
    const deltaX = this.touchStartX - this.touchEndX;
    if (Math.abs(deltaX) < 40) return;

    const direction: 'left' | 'right' = deltaX > 0 ? 'left' : 'right';
    this.triggerSlide(direction);
    this.startAutoScroll(); // reset 5-second clock after manual swipe
  }

  // ── Mood ─────────────────────────────────────────────────────────

  loadLatestMood(): void {
    try {
      const raw = localStorage.getItem(LATEST_MOOD_KEY);
      this.latestMood = raw ? (JSON.parse(raw) as LatestMood) : null;
    } catch {
      this.latestMood = null;
    }
  }
}
