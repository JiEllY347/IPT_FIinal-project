import { CommonModule, Location } from '@angular/common';
import { Component } from '@angular/core';
import { IonContent, IonIcon } from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import {
  menuOutline,
  leafOutline,
  arrowBackOutline,
  refreshOutline,
} from 'ionicons/icons';

interface Fact {
  fact: string;
  quote: string;
}

@Component({
  selector: 'app-mindfact',
  standalone: true,
  imports: [CommonModule, IonContent, IonIcon],
  templateUrl: './mindfact.page.html',
  styleUrls: ['./mindfact.page.scss'],
})
export class MindfactPage {
  facts: Fact[] = [
    {
      fact: 'Taking a deep breath can help reduce stress and improve your focus.',
      quote: 'Pause, breathe, and bring calm to your mind.',
    },
    {
      fact: 'Just 10 minutes of mindfulness a day can lower anxiety and boost mood.',
      quote: 'Small moments of stillness create big changes within.',
    },
    {
      fact: 'Gratitude journaling rewires your brain to notice more positive experiences.',
      quote: 'What you appreciate, appreciates in your heart.',
    },
    {
      fact: 'A short walk in nature can reduce cortisol and refresh your mind.',
      quote: 'Nature does not hurry, yet everything is accomplished.',
    },
    {
      fact: 'Smiling — even when forced — can trick your brain into feeling happier.',
      quote:
        'Let your smile change the world, not the world change your smile.',
    },
  ];

  idx = 0;

  constructor(private location: Location) {
    addIcons({
      menuOutline,
      leafOutline,
      arrowBackOutline,
      refreshOutline,
    });
  }

  get current(): Fact {
    return this.facts[this.idx];
  }

  nextFact(): void {
    this.idx = (this.idx + 1) % this.facts.length;
  }

  goBack(): void {
    this.location.back();
  }
}
