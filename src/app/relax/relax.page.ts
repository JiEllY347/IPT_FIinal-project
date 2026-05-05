import { CommonModule } from '@angular/common';
import {
  Component,
  ViewChild,
  ElementRef,
  AfterViewChecked,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonContent, IonIcon } from '@ionic/angular/standalone';
import { AudioService } from '../services/audio.service';
import { EmotionService, EmotionAnalysis } from '../services/emotion.service';

import { addIcons } from 'ionicons';
import {
  arrowBackOutline,
  homeOutline,
  bookOutline,
  personOutline,
  musicalNotes,
  chatbubbleEllipsesOutline,
  chevronDownOutline,
  sendOutline,
  arrowBackCircleOutline,
} from 'ionicons/icons';

export interface ChatMessage {
  text: string;
  mine: boolean;
  emotion?: EmotionAnalysis;
  isTyping?: boolean;
}

export interface MessageThread {
  id: number;
  name: string;
  initials: string;
  avatarColor: string;
  lastMessage: string;
  time: string;
  unread: boolean;
  messages: ChatMessage[];
  isAI?: boolean;
}

@Component({
  selector: 'app-relax',
  standalone: true,
  imports: [CommonModule, FormsModule, IonContent, IonIcon],
  templateUrl: './relax.page.html',
  styleUrls: ['./relax.page.scss'],
})
export class RelaxPage implements AfterViewChecked {
  @ViewChild('chatBody') chatBodyRef!: ElementRef<HTMLDivElement>;

  msgPanelOpen = false;
  activeThread: MessageThread | null = null;
  draftMessage = '';
  isAiTyping = false;

  private aiHistory: { role: 'user' | 'assistant'; content: string }[] = [];

  messageThreads: MessageThread[] = [
    {
      id: 0,
      name: 'GentleMind AI',
      initials: 'GM',
      avatarColor: '#728c5a',
      lastMessage: 'Hi! How are you feeling right now?',
      time: 'Now',
      unread: true,
      isAI: true,
      messages: [
        {
          text: "Hi there 🌿 I'm your GentleMind companion. How are you feeling right now? You can share anything — I'm here to listen.",
          mine: false,
        },
      ],
    },
    {
      id: 1,
      name: 'Dr. Santos',
      initials: 'DS',
      avatarColor: '#4a7fa5',
      lastMessage: 'How are you feeling today?',
      time: '10:32 AM',
      unread: true,
      messages: [
        { text: 'Hello! How are you feeling today?', mine: false },
        { text: 'I have been trying the breathing exercises.', mine: true },
        { text: 'That is wonderful to hear! Keep it up 🌿', mine: false },
      ],
    },
    {
      id: 2,
      name: 'Support Group',
      initials: 'SG',
      avatarColor: '#4a7fa5',
      lastMessage: 'Remember: you are not alone.',
      time: 'Yesterday',
      unread: true,
      messages: [
        { text: 'Welcome to the group! 💙', mine: false },
        { text: 'Thank you, happy to be here.', mine: true },
        { text: 'Remember: you are not alone.', mine: false },
      ],
    },
    {
      id: 3,
      name: 'Maria',
      initials: 'M',
      avatarColor: '#a07850',
      lastMessage: 'Let me know if you need anything.',
      time: 'Mon',
      unread: false,
      messages: [
        { text: 'Hey, just checking in on you 💛', mine: false },
        { text: 'I am doing okay, thanks for asking!', mine: true },
        { text: 'Let me know if you need anything.', mine: false },
      ],
    },
  ];

  get unreadCount(): number {
    return this.messageThreads.filter((t) => t.unread).length;
  }

  private shouldScrollDown = false;

  constructor(
    private router: Router,
    private audioService: AudioService,
    private emotionService: EmotionService,
  ) {
    addIcons({
      arrowBackOutline,
      homeOutline,
      bookOutline,
      personOutline,
      musicalNotes,
      chatbubbleEllipsesOutline,
      chevronDownOutline,
      sendOutline,
      arrowBackCircleOutline,
    });
  }

  ngAfterViewChecked(): void {
    if (this.shouldScrollDown) {
      this.scrollToBottom();
      this.shouldScrollDown = false;
    }
  }

  private scrollToBottom(): void {
    try {
      const el = this.chatBodyRef?.nativeElement;
      if (el) el.scrollTop = el.scrollHeight;
    } catch {}
  }

  toggleMessages(): void {
    this.msgPanelOpen = !this.msgPanelOpen;
    if (!this.msgPanelOpen) {
      this.activeThread = null;
    }
  }

  openThread(thread: MessageThread): void {
    thread.unread = false;
    this.activeThread = thread;
    this.shouldScrollDown = true;
  }

  closeThread(): void {
    this.activeThread = null;
  }

  async sendMessage(): Promise<void> {
    const text = this.draftMessage.trim();
    if (!text || !this.activeThread) return;

    this.activeThread.messages.push({ text, mine: true });
    this.activeThread.lastMessage = text;
    this.draftMessage = '';
    this.shouldScrollDown = true;

    if (this.activeThread.isAI) {
      this.isAiTyping = true;
      this.shouldScrollDown = true;

      try {
        const emotion = await this.emotionService.analyzeEmotion(text);

        const userMsg =
          this.activeThread.messages[this.activeThread.messages.length - 1];
        userMsg.emotion = emotion;

        const reply = await this.emotionService.getCalmingReply(
          text,
          emotion,
          this.aiHistory,
        );

        this.aiHistory.push({ role: 'user', content: text });
        this.aiHistory.push({ role: 'assistant', content: reply });
        if (this.aiHistory.length > 12) {
          this.aiHistory = this.aiHistory.slice(-12);
        }

        this.activeThread.messages.push({ text: reply, mine: false });
        this.activeThread.lastMessage = reply;
        this.activeThread.time = 'Now';
      } catch {
        this.activeThread.messages.push({
          text: "I'm here with you. Take a slow breath — you're doing okay. 🌿",
          mine: false,
        });
      } finally {
        this.isAiTyping = false;
        this.shouldScrollDown = true;
      }
    }
  }

  goBack(): void {
    this.router.navigateByUrl('/relax', { replaceUrl: true });
  }

  goHome(): void {
    this.router.navigateByUrl('/home', { replaceUrl: true });
  }

  goJournal(): void {
    this.router.navigateByUrl('/journal', { replaceUrl: true });
  }

  goRelax(): void {
    this.router.navigateByUrl('/relax', { replaceUrl: true });
  }

  goProfile(): void {
    this.router.navigateByUrl('/profile', { replaceUrl: true });
  }

  goToBreathing(): void {
    this.router.navigateByUrl('/breathing');
  }

  goToGentleStretch(): void {
    this.router.navigateByUrl('/gentlestretch');
  }

  playSound(src: string): void {
    this.audioService.play(src);
  }

  get currentSrc(): string | null {
    return this.audioService.getState().src;
  }

  get isPlaying(): boolean {
    return this.audioService.getState().playing;
  }
}
