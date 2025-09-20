import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: '',
		loadComponent: () => import('./features/portfolio/portfolio-container/portfolio-container').then(m => m.PortfolioContainerComponent),
		pathMatch: 'full',
		title: 'Portfolio'
	},
	{
		path: 'projects',
		loadComponent: () => import('./features/projects/projects-container').then(m => m.ProjectsContainerComponent),
		title: 'Projects'
	},
	{
		path: 'contact',
		loadComponent: () => import('./features/contact/contact-container').then(m => m.ContactContainerComponent),
		title: 'Contact'
	},
	{
		path: '**',
		redirectTo: ''
	}
];
