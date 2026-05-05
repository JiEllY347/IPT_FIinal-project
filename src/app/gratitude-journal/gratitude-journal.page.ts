import { Component } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonFab,
  IonFabButton,
  IonIcon,
  IonModal,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { add, chevronBack, close } from 'ionicons/icons';

interface Entry {
  id: string;
  title: string;
  date: string;
  body?: string;
}

@Component({
  selector: 'app-gratitude-journal',
  templateUrl: './gratitude-journal.page.html',
  styleUrls: ['./gratitude-journal.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonFab,
    IonFabButton,
    IonIcon,
    IonModal,
  ],
})
export class GratitudeJournalPage {
  entries: Entry[] = [
    {
      id: '1',
      title: 'Today I am grateful for...',
      date: 'Oct 27, 2023',
      body: 'the warm coffee, a productive meeting, and a beautiful sunset. 🌅✨',
    },
    { id: '2', title: 'Sunny Morning Walk', date: 'Oct 27, 2023' },
    { id: '3', title: 'Good health', date: 'Oct 27, 2023' },
  ];

  isModalOpen = false;
  draftTitle = '';
  draftBody = '';

  constructor(private location: Location) {
    addIcons({ add, chevronBack, close });
  }

  goBack() {
    this.location.back();
  }

  openModal() {
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
    this.draftTitle = '';
    this.draftBody = '';
  }

  addEntry() {
    const title = this.draftTitle.trim();
    if (!title) return;

    this.entries.unshift({
      id: crypto.randomUUID(),
      title,
      date: this.formatDate(new Date()),
      body: this.draftBody.trim() || undefined,
    });

    this.closeModal();
  }

  private formatDate(d: Date): string {
    return d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }
}
