import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavController } from '@ionic/angular';
import { RouterModule } from '@angular/router';

import {
  IonActionSheet,
  IonContent,
  IonIcon,
  IonToast,
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import {
  arrowBackOutline,
  checkmarkCircle,
  leafOutline,
  menuOutline,
  closeOutline,
  trashOutline,
} from 'ionicons/icons';

interface Mood {
  id: string;
  emoji: string;
  label: string;
}

interface Entry {
  id: string;
  emoji: string;
  label: string;
  note: string;
  date: string;
}

const STORAGE_KEY = 'gentlemind.entries.v1';
const LATEST_MOOD_KEY = 'gentlemind.latestMood.v1';

@Component({
  selector: 'app-mood',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonIcon,
    IonToast,
    IonActionSheet,
    RouterModule,
  ],
  templateUrl: './mood.page.html',
  styleUrls: ['./mood.page.scss'],
})
export class MoodPage implements OnInit {
  moods: Mood[] = [
    { id: 'happy', emoji: '😄', label: 'Happy' },
    { id: 'okay', emoji: '😊', label: 'Okay' },
    { id: 'calm', emoji: '😌', label: 'Calm' },
    { id: 'sad', emoji: '😢', label: 'Sad' },
    { id: 'stressed', emoji: '😣', label: 'Stressed' },
    { id: 'tired', emoji: '😪', label: 'Tired' },
  ];

  selected: string | null = null;
  note = '';
  entries: Entry[] = [];
  toastOpen = false;
  menuOpen = false;

  actionButtons = [
    {
      text: 'Clear all history',
      role: 'destructive',
      icon: 'trash-outline',
      handler: () => this.clearHistory(),
    },
    {
      text: 'Cancel',
      role: 'cancel',
      icon: 'close-outline',
    },
  ];

  constructor(private navCtrl: NavController) {
    addIcons({
      arrowBackOutline,
      menuOutline,
      leafOutline,
      checkmarkCircle,
      closeOutline,
      trashOutline,
    });
  }

  ngOnInit(): void {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) this.entries = JSON.parse(raw) as Entry[];
    } catch {
      this.entries = [];
    }
  }

  goBack(): void {
    this.navCtrl.back();
  }

  saveMood(): void {
    if (!this.selected) return;

    const mood = this.moods.find((x) => x.id === this.selected);
    if (!mood) return;

    const entry: Entry = {
      id: crypto.randomUUID(),
      emoji: mood.emoji,
      label: mood.label,
      note: this.note.trim(),
      date: new Date().toISOString(),
    };

    this.entries = [entry, ...this.entries];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.entries));
    localStorage.setItem(LATEST_MOOD_KEY, JSON.stringify(entry));

    this.toastOpen = true;
    this.selected = null;
    this.note = '';
  }

  clearHistory(): void {
    this.entries = [];
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(LATEST_MOOD_KEY);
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
}
