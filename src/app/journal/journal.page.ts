import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { addIcons } from 'ionicons';
import {
  arrowBackOutline,
  bookOutline,
  homeOutline,
  moonOutline,
  personOutline,
  add,
  searchOutline,
  play,
  pause,
  closeOutline,
  trashOutline,
} from 'ionicons/icons';
import { IonContent, IonIcon, IonSearchbar } from '@ionic/angular/standalone';
import { AudioService } from '../services/audio.service';

interface JournalEntry {
  id: string;
  note: string;
  date: string;
}

const STORAGE_KEY = 'gentlemind.journal.v1';

@Component({
  selector: 'app-journal',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    IonContent,
    IonIcon,
    IonSearchbar,
  ],
  templateUrl: './journal.page.html',
  styleUrls: ['./journal.page.scss'],
})
export class JournalPage {
  entries: JournalEntry[] = [];
  searchTerm = '';
  showNewEntry = false;
  newNote = '';

  constructor(private audioService: AudioService) {
    addIcons({
      arrowBackOutline,
      bookOutline,
      homeOutline,
      moonOutline,
      personOutline,
      add,
      searchOutline,
      play,
      pause,
      closeOutline,
      trashOutline,
    });
  }

  ngOnInit(): void {
    this.loadEntries();
  }

  toggleAudio(): void {
    if (this.isPlaying) {
      this.audioService.pause();
    } else if (this.currentSrc) {
      this.audioService.play(this.currentSrc);
    }
  }

  get currentSrc(): string | null {
    return this.audioService.getState().src;
  }

  get isPlaying(): boolean {
    return this.audioService.getState().playing;
  }

  openNewNote(): void {
    this.showNewEntry = true;
    setTimeout(() => {
      const textarea = document.querySelector(
        '.new-entry-card textarea',
      ) as HTMLTextAreaElement | null;
      textarea?.focus();
    });
  }

  closeNewNote(): void {
    this.showNewEntry = false;
    this.newNote = '';
  }

  saveNote(): void {
    const noteText = this.newNote.trim();
    if (!noteText) {
      return;
    }

    const entry: JournalEntry = {
      id: this.createId(),
      note: noteText,
      date: new Date().toISOString(),
    };

    this.entries = [entry, ...this.entries];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.entries));
    this.newNote = '';
    this.showNewEntry = false;
  }

  deleteNote(id: string): void {
    this.entries = this.entries.filter((entry) => entry.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.entries));
  }

  get filteredEntries(): JournalEntry[] {
    const term = this.searchTerm.trim().toLowerCase();
    return term
      ? this.entries.filter((entry) => entry.note.toLowerCase().includes(term))
      : this.entries;
  }

  formatDay(iso: string): string {
    const d = new Date(iso);
    const today = new Date();
    const yest = new Date();
    yest.setDate(today.getDate() - 1);

    const same = (a: Date, b: Date) => a.toDateString() === b.toDateString();

    if (same(d, today)) return 'Today';
    if (same(d, yest)) return 'Yesterday';

    return d.toLocaleDateString(undefined, { month: 'long', day: 'numeric' });
  }

  private createId(): string {
    return typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  }

  private loadEntries(): void {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      this.entries = raw ? (JSON.parse(raw) as JournalEntry[]) : [];
    } catch {
      this.entries = [];
    }
  }
}
