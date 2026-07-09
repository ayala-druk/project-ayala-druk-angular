import { Injectable } from '@angular/core';
import { Article } from '../models/article';
import { ArticlesService } from './articles';

@Injectable({
  providedIn: 'root'
})
export class ProgressService {

  constructor(private articlesService: ArticlesService) {}

  isEligible(userId: number): boolean {
    const articles = this.articlesService.getByUserId(userId);
    return articles.length > 0 && articles.every((article: Article) => article.isRead);
  }
   getProgress(userId: number): { total: number; read: number } {
    const articles = this.articlesService.getByUserId(userId);
    const read = articles.filter((article: Article) => article.isRead).length;
    return { total: articles.length, read };
  }
}
