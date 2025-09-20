import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Skill, SkillLevel } from '../../../core/models/portfolio.model';

@Component({
  selector: 'app-skill-badge',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skill-badge.html',
  styleUrl: './skill-badge.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SkillBadgeComponent {
  @Input({ required: true }) skill!: Skill;
  @Input() showLevel = true;
  @Input() showExperience = false;

  get levelClass(): string {
    return `level-${this.skill.level.toLowerCase().replace(' ', '-')}`;
  }

  get experienceText(): string {
    if (!this.skill.yearsOfExperience) return '';
    const years = this.skill.yearsOfExperience;
    return years === 1 ? '1 year' : `${years} years`;
  }
}
