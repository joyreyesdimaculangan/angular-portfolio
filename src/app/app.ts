import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PortfolioContainerComponent } from './features/portfolio/portfolio-container/portfolio-container';

@Component({
  selector: 'app-root',
  imports: [PortfolioContainerComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular-portfolio');
}
