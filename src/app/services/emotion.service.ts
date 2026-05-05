import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export interface EmotionResult {
  label: string;
  score: number;
}

export interface EmotionAnalysis {
  dominant: string;
  score: number;
  all: EmotionResult[];
  emoji: string;
  color: string;
}

@Injectable({ providedIn: 'root' })
export class EmotionService {
  // Get a FREE token at: https://huggingface.co/settings/tokens
  private readonly HF_TOKEN = 'hf_YOUR_TOKEN_HERE';

  private readonly HF_URL =
    'https://api-inference.huggingface.co/models/j-hartmann/emotion-english-distilroberta-base';

  private readonly ANTHROPIC_URL = 'https://api.anthropic.com/v1/messages';

  // Get your key at: https://console.anthropic.com/
  private readonly ANTHROPIC_KEY = 'sk-ant-YOUR_KEY_HERE';

  private readonly EMOTION_EMOJIS: Record<string, string> = {
    joy: '😊',
    sadness: '😔',
    anger: '😤',
    fear: '😰',
    disgust: '😣',
    surprise: '😲',
    neutral: '😌',
  };

  private readonly EMOTION_COLORS: Record<string, string> = {
    joy: '#728c5a',
    sadness: '#4a7fa5',
    anger: '#c0504d',
    fear: '#7b5ea7',
    disgust: '#a07850',
    surprise: '#d4a017',
    neutral: '#6d7280',
  };

  constructor(private http: HttpClient) {}

  async analyzeEmotion(text: string): Promise<EmotionAnalysis> {
    try {
      const headers = new HttpHeaders({
        Authorization: `Bearer ${this.HF_TOKEN}`,
        'Content-Type': 'application/json',
      });

      const response = await firstValueFrom(
        this.http.post<EmotionResult[][]>(
          this.HF_URL,
          { inputs: text },
          { headers },
        ),
      );

      const results: EmotionResult[] = response[0] ?? [];
      const dominant = results.reduce(
        (best, cur) => (cur.score > best.score ? cur : best),
        results[0],
      );

      return {
        dominant: dominant.label,
        score: dominant.score,
        all: results,
        emoji: this.EMOTION_EMOJIS[dominant.label] ?? '😌',
        color: this.EMOTION_COLORS[dominant.label] ?? '#6d7280',
      };
    } catch {
      return {
        dominant: 'neutral',
        score: 1,
        all: [],
        emoji: '😌',
        color: '#6d7280',
      };
    }
  }

  async getCalmingReply(
    userMessage: string,
    emotion: EmotionAnalysis,
    history: { role: 'user' | 'assistant'; content: string }[],
  ): Promise<string> {
    try {
      const headers = new HttpHeaders({
        'x-api-key': this.ANTHROPIC_KEY,
        'anthropic-version': '2023-06-01',
        'Content-Type': 'application/json',
      });

      const systemPrompt = `You are GentleMind, a warm and compassionate AI wellness companion inside a mental wellness app called GentleMind. Your role is to help users cope with stress, anxiety, and difficult emotions through calm, supportive conversation.

The user's current detected emotion is: ${emotion.dominant} (confidence: ${Math.round(emotion.score * 100)}%).

Guidelines:
- Keep replies SHORT — 2 to 4 sentences max. This is a mobile chat, not an essay.
- Be warm, gentle, and non-judgmental.
- Acknowledge their emotion naturally without being robotic about it.
- Offer a simple coping tip or calming thought when appropriate.
- Never diagnose or give medical advice.
- Use soft, grounded language. Avoid toxic positivity.
- Occasionally suggest the breathing exercises or calm music available in the app.`;

      const messages = [
        ...history.slice(-6),
        { role: 'user' as const, content: userMessage },
      ];

      const body = {
        model: 'claude-sonnet-4-20250514',
        max_tokens: 200,
        system: systemPrompt,
        messages,
      };

      const response: any = await firstValueFrom(
        this.http.post(this.ANTHROPIC_URL, body, { headers }),
      );

      return (
        response?.content?.[0]?.text?.trim() ??
        "I'm here with you. Take a slow breath — you're doing okay. 🌿"
      );
    } catch {
      const fallbacks: Record<string, string> = {
        joy: "That's wonderful! Hold onto that feeling — you deserve it. 🌿",
        sadness: "It's okay to feel sad sometimes. I'm right here with you. 💙",
        anger:
          "Take a slow breath. Whatever you're feeling is valid — let's work through it together.",
        fear: "You're safe here. Let's take this one breath at a time. 🌿",
        disgust: "That sounds really tough. You don't have to face it alone.",
        surprise:
          'Life can be unexpected. Take a moment to breathe and recenter yourself.',
        neutral:
          "I'm here whenever you need to talk. How can I support you today?",
      };
      return fallbacks[emotion.dominant] ?? "I'm here for you. 🌿";
    }
  }
}
