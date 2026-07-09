
import { Injectable } from '@angular/core';
import { Article } from '../models/article';

@Injectable({
  providedIn: 'root'
})
export class ArticlesService {
   private articles: Article[] = [
    { id: 1, userId: 1, title: 'מבוא ל-Angular', content: 'מאמר על יסודות Angular והארכיטקטורה הבסיסית.', isRead: false },
    { id: 2, userId: 1, title: 'Components ב-Angular', content: 'סקירה של קומפוננטות, מחזור חיים ותקשורת.', isRead: false },
    { id: 3, userId: 1, title: 'Services ו-DI', content: 'הסבר על שירותים והזרקת תלויות.', isRead: false },
    { id: 4, userId: 2, title: 'Routing ב-Angular', content: 'מדריך לניווט בין דפים באמצעות Router.', isRead: false },
    { id: 5, userId: 2, title: 'Forms ב-Angular', content: 'השוואה בין Template-driven ל-Reactive Forms.', isRead: false },
    { id: 6, userId: 3, title: 'RxJS בסיסי', content: 'הכרות עם Observables ותכנות ריאקטיבי.', isRead: false },
    { id: 7, userId: 3, title: 'HTTP Client', content: 'שימוש ב-HttpClient לתקשורת עם שרת.', isRead: false },
    { id: 8, userId: 3, title: 'State Management', content: 'ניהול מצב באמצעות Services ו-BehaviorSubject.', isRead: false },
    { id: 9, userId: 3, title: 'Testing ב-Angular', content: 'בדיקות יחידה עם Jasmine ו-Karma.', isRead: false },
    { id: 10, userId: 4, title: 'Pipes ב-Angular', content: 'שימוש ב-Pipes מובנים ויצירת Pipes מותאמים.', isRead: false },
    { id: 11, userId: 4, title: 'Directives ב-Angular', content: 'Structural ו-Attribute Directives.', isRead: false },
    { id: 12, userId: 4, title: 'Angular CLI', content: 'שימוש בכלי שורת הפקודה ליצירה והרצה.', isRead: false }
  ];

  getByUserId(userId: number): Article[] {
    return this.articles.filter(article => article.userId === userId);
  }

  toggleReadStatus(articleId: number): void {
    const article = this.articles.find(a => a.id === articleId);
    if (article) {
      article.isRead = !article.isRead;
    }
  }
}