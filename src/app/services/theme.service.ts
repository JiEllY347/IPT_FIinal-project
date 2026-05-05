import { Injectable } from '@angular/core';

type ThemeMode = 'light' | 'dark';
const THEME_KEY = 'gentlemind.theme.v1';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  theme: ThemeMode = 'light';

  constructor() {
    this.loadTheme();
  }

  loadTheme(): void {
    const saved = localStorage.getItem(THEME_KEY);
    this.theme = saved === 'dark' ? 'dark' : 'light';
    this.applyTheme();
  }

  setTheme(theme: ThemeMode): void {
    this.theme = theme;
    localStorage.setItem(THEME_KEY, theme);
    this.applyTheme();
  }

  toggleTheme(): void {
    this.setTheme(this.theme === 'dark' ? 'light' : 'dark');
  }

  isDark(): boolean {
    return this.theme === 'dark';
  }

  private applyTheme(): void {
    document.documentElement.classList.toggle('dark', this.theme === 'dark');
    document.documentElement.classList.toggle('light', this.theme === 'light');
    document.body.classList.toggle('dark', this.theme === 'dark');
    document.body.classList.toggle('light', this.theme === 'light');
  }
}
