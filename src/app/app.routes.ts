import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'splash',
    pathMatch: 'full',
  },
  {
    path: 'splash',
    loadComponent: () =>
      import('./splash/splash.page').then((m) => m.SplashPage),
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'signup',
    loadComponent: () =>
      import('./signup/signup.page').then((m) => m.SignupPage),
  },
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'journal',
    loadComponent: () =>
      import('./journal/journal.page').then((m) => m.JournalPage),
  },
  {
    path: 'relax',
    loadComponent: () => import('./relax/relax.page').then((m) => m.RelaxPage),
  },
  {
    path: 'profile',
    loadComponent: () =>
      import('./profile/profile.page').then((m) => m.ProfilePage),
  },
  {
    path: 'mood',
    loadComponent: () => import('./mood/mood.page').then((m) => m.MoodPage),
  },
  {
    path: 'breathing',
    loadComponent: () =>
      import('./breathing/breathing.page').then((m) => m.BreathingPage),
  },
  {
    path: 'mindfact',
    loadComponent: () =>
      import('./mindfact/mindfact.page').then((m) => m.MindfactPage),
  },
  {
    path: 'gentlestretch',
    loadComponent: () =>
      import('./gentlestretch/gentlestretch.page').then(
        (m) => m.GentleStretchPage,
      ),
  },
  {
    path: 'activities',
    loadComponent: () =>
      import('./activities/activities.page').then((m) => m.ActivitiesPage),
  },
  {
    path: 'aboutme',
    loadComponent: () =>
      import('./aboutme/aboutme.page').then((m) => m.AboutMePage),
  },
  {
    path: 'bedtimestories',
    loadComponent: () =>
      import('./bedtimestories/bedtimestories.page').then(
        (m) => m.BedtimeStoriesPage,
      ),
  },
  {
    path: 'gratitude-journal',
    loadComponent: () =>
      import('./gratitude-journal/gratitude-journal.page').then(
        (m) => m.GratitudeJournalPage,
      ),
  },

  {
    path: 'focus-timer',
    loadComponent: () =>
      import('./focus-timer/focus-timer.page').then((m) => m.FocusTimerPage),
  },

  {
    path: 'brain-dump',
    loadComponent: () =>
      import('./brain-dump/brain-dump.page').then((m) => m.BrainDumpPage),
  },

  {
    path: 'aboutus',
    loadComponent: () =>
      import('./aboutus/aboutus.page').then((m) => m.AboutUsPage),
  },

  {
    path: 'forgot-password',
    loadComponent: () =>
      import('./forgot-password/forgot-password.page').then(
        (m) => m.ForgotPasswordPage,
      ),
  },

  {
    path: '**', // ✅ Always last — only catches truly unknown paths
    redirectTo: 'splash',
  },
];
