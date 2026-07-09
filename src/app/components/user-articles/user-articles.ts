  
  import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from '../../models/user';
import { Article } from '../../models/article';
import { UsersService } from '../../services/users';
import { ArticlesService } from '../../services/articles';
import { ProgressService } from '../../services/progress';
@Component({
  selector: 'app-user-articles',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-articles.html',
  styleUrl: './user-articles.css'
})
export class UserArticlesComponent implements OnInit {

  user: User | undefined;
  articles: Article[] = [];
  isEligible: boolean = false;
  progress: { total: number; read: number } = { total: 0, read: 0 };

  
    constructor(
    private route: ActivatedRoute,
    private router: Router,
    private usersService: UsersService,
    private articlesService: ArticlesService,
    private progressService: ProgressService
  ) {}
    ngOnInit(): void {
    const userId = Number(this.route.snapshot.paramMap.get('userId'));
    this.user = this.usersService.getById(userId);
    this.loadArticles(userId);
  }

  toggleRead(articleId: number): void {
  
  
  
  this.articlesService.toggleReadStatus(articleId);
    if (this.user) {
      this.loadArticles(this.user.id);
    }
  }

  goBack(): void {
    if (this.user) {
      this.router.navigate(['/users', this.user.id]);
    }
  }

  private loadArticles(userId: number): void {
    this.articles = this.articlesService.getByUserId(userId);
    this.isEligible = this.progressService.isEligible(userId);
    this.progress = this.progressService.getProgress(userId);
  }
}