import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../../core/services/portfolio.service';
import { ProjectCardComponent } from '../../../shared/components/project-card/project-card';
import { SkillBadgeComponent } from '../../../shared/components/skill-badge/skill-badge';
import { Project, PersonalInfo, Skill, SkillCategory } from '../../../core/models/portfolio.model';

@Component({
  selector: 'app-portfolio-container',
  standalone: true,
  imports: [CommonModule, ProjectCardComponent, SkillBadgeComponent],
  templateUrl: './portfolio-container.html',
  styleUrl: './portfolio-container.scss'
})
export class PortfolioContainerComponent implements OnInit {
  // Smart component: Injects services and manages state
  private portfolioService = inject(PortfolioService);
  
  // Local component state
  selectedSkillCategory = signal<SkillCategory | 'all'>('all');

  // Computed properties from service
  personalInfo = this.portfolioService.personalInfo;
  featuredProjects = this.portfolioService.featuredProjects;
  skills = this.portfolioService.skills;
  skillsByCategory = this.portfolioService.skillsByCategory;
  isLoading = this.portfolioService.isLoading;

  // Enum for template access
  SkillCategory = SkillCategory;

  ngOnInit(): void {
    // Smart component: Handles data loading and business logic
    this.portfolioService.loadPortfolioData().subscribe();
  }

  // Smart component methods: Handle business logic and user interactions
  onProjectClick(project: Project): void {
    console.log('Project clicked:', project.title);
    // Here you could navigate to project details, open modal, etc.
    // This is where business logic would go
  }

  onDemoClick(project: Project): void {
    if (project.demoUrl) {
      window.open(project.demoUrl, '_blank');
    }
  }

  onGithubClick(project: Project): void {
    if (project.githubUrl) {
      window.open(project.githubUrl, '_blank');
    }
  }

  onSkillCategoryFilter(category: SkillCategory | 'all'): void {
    this.selectedSkillCategory.set(category);
  }

  getFilteredSkills(): Skill[] {
    if (this.selectedSkillCategory() === 'all') {
      return this.skills();
    }
    return this.skills().filter(skill => skill.category === this.selectedSkillCategory());
  }

  // Track by functions for performance optimization
  trackByProject(index: number, project: Project): string {
    return project.id;
  }

  trackBySkill(index: number, skill: Skill): string {
    return skill.id;
  }
}
