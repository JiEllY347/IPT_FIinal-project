import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  chevronBack,
  happyOutline,
  heartOutline,
  rainyOutline,
  shield,
  sparklesOutline,
} from 'ionicons/icons';

interface Mood {
  label: string;
  icon: string;
  bg: string;
  category: string;
}

interface Workout {
  title: string;
  desc: string;
  image: string;
  badge: boolean;
  category: string;
  route: string; // ✅ Added: navigation route for each card
}

@Component({
  selector: 'app-activities',
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonButton,
    IonIcon,
    IonTitle,
    IonContent,
    RouterLink, // ✅ Already present — needed for [routerLink] in template
  ],
  templateUrl: './activities.page.html',
  styleUrls: ['./activities.page.scss'],
})
export class ActivitiesPage {
  activeCategory = 'All';

  categories = ['All', 'Sleep', 'Emotional', 'Mindfulness', 'Focus'];

  moods: Mood[] = [
    {
      label: 'Anxious?',
      icon: 'happy-outline',
      bg: '#dcd6e2',
      category: 'Emotional',
    },
    {
      label: 'Feeling down?',
      icon: 'rainy-outline',
      bg: '#d4dfe8',
      category: 'Emotional',
    },
    {
      label: 'Self-love',
      icon: 'heart-outline',
      bg: '#f1d4d0',
      category: 'Mindfulness',
    },
    {
      label: 'Positivity',
      icon: 'sparkles-outline',
      bg: '#ece8c2',
      category: 'Focus',
    },
  ];

  workouts: Workout[] = [
    {
      title: 'Brain Dump',
      desc: 'Clear mental clutter and create space for what matters.',
      image: 'assets/img/bubbles.png',
      badge: true,
      category: 'Mindfulness',
      route: '/brain-dump', // ✅ Set your actual route path here
    },
    {
      title: 'Bedtime Stories',
      desc: 'Guide yourself into a peaceful night through soft rhyming stories and lullaby music.',
      image: 'assets/img/book.png',
      badge: true,
      category: 'Sleep',
      route: '/bedtimestories', // ✅ Matches your BedtimeStoriesPage route
    },
    {
      title: 'About Me',
      desc: 'Discover more about yourself and boost your self-awareness and self-compassion.',
      image: 'assets/img/duck.png',
      badge: true,
      category: 'Emotional',
      route: '/aboutme', // ✅ Set your actual route path here
    },
    {
      title: 'Focus Timer',
      desc: 'Build healthier focus habits and ease workload pressure.',
      image: 'assets/img/alarm-clock.png',
      badge: true,
      category: 'Focus',
      route: '/focus-timer', // ✅ Set your actual route path here
    },
    {
      title: 'Gratitude Journal',
      desc: 'Reflect on the small joys and grow a daily appreciation practice.',
      image: 'assets/img/journaling.png',
      badge: true,
      category: 'Emotional',
      route: '/gratitude-journal', // ✅ Set your actual route path here
    },
  ];

  get filteredWorkouts(): Workout[] {
    if (this.activeCategory === 'All') return this.workouts;
    return this.workouts.filter((w) => w.category === this.activeCategory);
  }

  constructor() {
    addIcons({
      chevronBack,
      shield,
      happyOutline,
      rainyOutline,
      heartOutline,
      sparklesOutline,
    });
  }
}
