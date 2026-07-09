import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from '../../models/user';
import { UsersService } from '../../services/users';
import { ProgressService } from '../../services/progress';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css'
})
export class UserProfileComponent implements OnInit {

  user: User | undefined;
  isEligible: boolean = false;
  progress: { total: number; read: number } = { total: 0, read: 0 };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private usersService: UsersService,
    private progressService: ProgressService
  ) {}
  ngOnInit(): void {
    const userId = Number(this.route.snapshot.paramMap.get('userId'));
    this.user = this.usersService.getById(userId);
    this.isEligible = this.progressService.isEligible(userId);
    this.progress = this.progressService.getProgress(userId);
  }

  goToArticles(): void {
    if (this.user) {
      this.router.navigate(['/users', this.user.id, 'articles']);
    }
  }

  goBack(): void {
    this.router.navigate(['/users']);
  }
}