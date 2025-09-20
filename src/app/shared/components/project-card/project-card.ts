import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Project } from '../../../core/models/portfolio.model';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './project-card.html',
  styleUrl: './project-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush // Best practice: OnPush strategy for dumb components
})
export class ProjectCardComponent {
  @Input({ required: true }) project!: Project;
  @Input() showFullDescription = false;
  
  // Output events - dumb components only emit events, never handle business logic
  @Output() projectClick = new EventEmitter<Project>();
  @Output() demoClick = new EventEmitter<Project>();
  @Output() githubClick = new EventEmitter<Project>();

  onProjectClick(): void {
    this.projectClick.emit(this.project);
  }

  onDemoClick(event: Event): void {
    event.stopPropagation(); // Prevent project click event
    this.demoClick.emit(this.project);
  }

  onGithubClick(event: Event): void {
    event.stopPropagation(); // Prevent project click event
    this.githubClick.emit(this.project);
  }

  // Utility method for trackBy (performance optimization)
  trackByTechnology(index: number, technology: string): string {
    return technology;
  }
}
