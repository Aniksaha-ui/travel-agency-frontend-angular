import { CommonModule } from '@angular/common';
import {
  AfterViewChecked,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  inject,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { APP_CONTENT } from '@core/config/app-content.config';
import { ChatApiResponse, ChatService } from '@core/services/chat.service';
import { ThemeService } from '@core/services/theme.service';

interface ChatMessage {
  id: number;
  sender: 'assistant' | 'user';
  text?: string;
  html?: string;
  time: string;
  isError?: boolean;
}

interface ChatShortcut {
  icon: string;
  title: string;
  subtitle: string;
  prompt: string;
}

@Component({
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  selector: 'app-aichotbot',
  templateUrl: './aichotbot.component.html',
  styleUrls: ['./aichotbot.component.css'],
})
export class AichotbotComponent implements AfterViewChecked, OnDestroy {
  @ViewChild('messagesPane')
  private messagesPane?: ElementRef<HTMLDivElement>;

  readonly brand = APP_CONTENT.brand;
  readonly themeService = inject(ThemeService);

  promptControl = new FormControl('');
  messages: ChatMessage[] = [];
  isTyping = false;
  copiedMessageId: number | null = null;

  readonly shortcuts: ChatShortcut[] = [
    {
      icon: 'fas fa-umbrella-beach',
      title: "Cox's Bazar Getaway",
      subtitle: '3-day coastal itinerary with stays',
      prompt: "Plan a 3-day relaxing Cox's Bazar itinerary for 2 adults with sea-view stay ideas.",
    },
    {
      icon: 'fas fa-passport',
      title: 'Visa Checklist',
      subtitle: 'Compare Thailand & Malaysia visas',
      prompt: 'Compare Thailand and Malaysia tourist visa requirements and processing times.',
    },
    {
      icon: 'fas fa-suitcase-rolling',
      title: 'Holiday Packages',
      subtitle: 'All-inclusive family tour deals',
      prompt: 'Recommend family-friendly all-inclusive holiday packages available right now.',
    },
    {
      icon: 'fas fa-mountain',
      title: 'Sylhet & Hill Escapes',
      subtitle: 'Best season & hidden spots',
      prompt: 'What is the best season to visit Sylhet and Sajek Valley, and what should we pack?',
    },
  ];

  private nextId = 1;
  private shouldScrollToBottom = true;
  private requestSubscription?: Subscription;

  constructor(private chatService: ChatService) {}

  get canSend(): boolean {
    return !this.isTyping && !!this.promptControl.value?.trim();
  }

  get hasConversation(): boolean {
    return this.messages.length > 0 || this.isTyping;
  }

  ngAfterViewChecked(): void {
    if (!this.shouldScrollToBottom || !this.messagesPane) {
      return;
    }

    const container = this.messagesPane.nativeElement;
    container.scrollTop = container.scrollHeight;
    this.shouldScrollToBottom = false;
  }

  startNewChat(): void {
    this.requestSubscription?.unsubscribe();
    this.isTyping = false;
    this.messages = [];
    this.promptControl.setValue('');
  }

  useShortcut(prompt: string): void {
    if (this.isTyping) {
      return;
    }
    this.sendMessage(prompt);
  }

  onComposerSubmit(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.sendMessage();
  }

  sendMessage(prefilledPrompt?: string): void {
    if (this.isTyping) {
      return;
    }

    const message = (prefilledPrompt ?? this.promptControl.value ?? '').trim();
    if (!message) {
      return;
    }

    const history = this.previousUserMessages();
    this.messages = [...this.messages, this.createMessage('user', { text: message })];
    this.promptControl.setValue('');
    this.isTyping = true;
    this.shouldScrollToBottom = true;

    this.requestSubscription?.unsubscribe();
    this.requestSubscription = this.chatService.sendMessage(message, history).subscribe({
      next: (response) => {
        const html = this.extractResponseHtml(response);
        const fallbackText =
          'I received a response, but there was no formatted travel result to show.';

        this.messages = [
          ...this.messages,
          this.createMessage('assistant', html ? { html } : { text: fallbackText }),
        ];
        this.isTyping = false;
        this.shouldScrollToBottom = true;
      },
      error: (error) => {
        const errorMessage =
          error?.message === 'AUTH_TOKEN_MISSING'
            ? 'Please sign in first so I can connect to the live travel concierge with your account.'
            : 'I could not reach the travel concierge right now. Please try again in a moment.';

        this.messages = [
          ...this.messages,
          this.createMessage('assistant', {
            text: errorMessage,
            isError: true,
          }),
        ];
        this.isTyping = false;
        this.shouldScrollToBottom = true;
      },
    });
  }

  cancelRequest(): void {
    if (!this.isTyping) {
      return;
    }

    this.requestSubscription?.unsubscribe();
    this.isTyping = false;
  }

  copyMessage(message: ChatMessage): void {
    const plainText = this.htmlToText(message.html) || message.text || '';
    if (!plainText) {
      return;
    }

    navigator.clipboard?.writeText(plainText).catch(() => {});
    this.copiedMessageId = message.id;
    setTimeout(() => {
      if (this.copiedMessageId === message.id) {
        this.copiedMessageId = null;
      }
    }, 1800);
  }

  ngOnDestroy(): void {
    this.requestSubscription?.unsubscribe();
  }

  private createMessage(
    sender: 'assistant' | 'user',
    content: { text?: string; html?: string; isError?: boolean }
  ): ChatMessage {
    return {
      id: this.nextId++,
      sender,
      text: content.text,
      html: content.html,
      time: this.formatTime(),
      isError: content.isError,
    };
  }

  private extractResponseHtml(response: ChatApiResponse): string | undefined {
    const rawHtml = response.html?.full;
    if (!rawHtml) {
      return undefined;
    }

    return this.normalizeResponseHtml(rawHtml);
  }

  private normalizeResponseHtml(html: string): string {
    const parser = new DOMParser();
    const documentFragment = parser.parseFromString(html, 'text/html');

    documentFragment.querySelectorAll('script, style, iframe, object, embed, link').forEach((node) => {
      node.remove();
    });

    documentFragment.querySelectorAll('*').forEach((element) => {
      Array.from(element.attributes).forEach((attribute) => {
        const attrName = attribute.name.toLowerCase();
        if (attrName === 'style' || attrName.startsWith('on')) {
          element.removeAttribute(attribute.name);
        }
      });
    });

    return documentFragment.body.innerHTML;
  }

  private htmlToText(html?: string): string {
    if (!html) {
      return '';
    }

    const parser = new DOMParser();
    const documentFragment = parser.parseFromString(html, 'text/html');
    return documentFragment.body.textContent?.trim() || '';
  }

  private previousUserMessages(): string[] {
    return this.messages
      .filter((entry) => entry.sender === 'user' && !!entry.text?.trim())
      .slice(-8)
      .map((entry) => entry.text!.trim());
  }

  private formatTime(): string {
    return new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  }
}
