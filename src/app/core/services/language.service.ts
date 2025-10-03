import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private readonly STORAGE_KEY = 'selectedLanguage';
  private readonly DEFAULT_LANG = 'en';

  constructor(
    private translate: TranslateService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.initializeLanguage();
  }

  private initializeLanguage(): void {
    this.translate.addLangs(['ar', 'en', 'fr']);
    this.translate.setFallbackLang(this.DEFAULT_LANG);
    
    const savedLang = this.getSavedLanguage();
    this.translate.use(savedLang);
    this.updateDocumentDirection(savedLang);
  }

  private getSavedLanguage(): string {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem(this.STORAGE_KEY) || this.DEFAULT_LANG;
    }
    return this.DEFAULT_LANG;
  }

  private saveLanguage(lang: string): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.STORAGE_KEY, lang);
    }
  }

  private updateDocumentDirection(lang: string): void {
    if (isPlatformBrowser(this.platformId)) {
      const isRTL = lang === 'ar';
      document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
      document.documentElement.setAttribute('lang', lang);
    }
  }

  switchLanguage(lang: string): void {
    this.translate.use(lang);
    this.saveLanguage(lang);
    this.updateDocumentDirection(lang);
  }

  getCurrentLanguage(): string {
    return this.translate.currentLang || this.DEFAULT_LANG;
  }

  isRTL(): boolean {
    return this.getCurrentLanguage() === 'ar';
  }
}
