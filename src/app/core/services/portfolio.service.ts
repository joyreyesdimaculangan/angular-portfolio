import { Injectable, signal, computed } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import {
    PersonalInfo,
    Project,
    Skill,
    Experience,
    Education,
    SkillCategory,
    SkillLevel,
    ProjectStatus,
    SocialLink
} from '../models/portfolio.model';

@Injectable({
    providedIn: 'root'
})
export class PortfolioService {
    // Using signals for reactive state management (Angular best practice)
    private _personalInfo = signal<PersonalInfo | null>(null);
    private _projects = signal<Project[]>([]);
    private _skills = signal<Skill[]>([]);
    private _experience = signal<Experience[]>([]);
    private _education = signal<Education[]>([]);
    private _loading = signal<boolean>(false);

    // Computed signals for derived state
    readonly personalInfo = this._personalInfo.asReadonly();
    readonly projects = this._projects.asReadonly();
    readonly featuredProjects = computed(() =>
        this._projects().filter(project => project.featured)
    );
    readonly skills = this._skills.asReadonly();
    readonly skillsByCategory = computed(() => {
        const skillsMap = new Map<SkillCategory, Skill[]>();
        this._skills().forEach(skill => {
            if (!skillsMap.has(skill.category)) {
                skillsMap.set(skill.category, []);
            }
            skillsMap.get(skill.category)!.push(skill);
        });
        return skillsMap;
    });
    readonly experience = this._experience.asReadonly();
    readonly education = this._education.asReadonly();
    readonly isLoading = this._loading.asReadonly();

    constructor() {
        this.loadMockData();
    }

    // Smart component methods - handle business logic and state management
    loadPortfolioData(): Observable<void> {
        this._loading.set(true);

        // Simulate API call
        return new Observable(observer => {
            setTimeout(() => {
                this.loadMockData();
                this._loading.set(false);
                observer.next();
                observer.complete();
            }, 1000);
        });
    }

    getProjectById(id: string): Project | undefined {
        return this._projects().find(project => project.id === id);
    }

    addProject(project: Project): void {
        this._projects.update(projects => [...projects, project]);
    }

    updateProject(id: string, updates: Partial<Project>): void {
        this._projects.update(projects =>
            projects.map(project =>
                project.id === id ? { ...project, ...updates } : project
            )
        );
    }

    private loadMockData(): void {
        // Mock personal information
        const personalInfo: PersonalInfo = {
            id: '1',
            name: 'Joy Dimaculangan',
            title: 'Aspiring Angular Developer',
            bio: 'Passionate full-stack developer with expertise in Angular, TypeScript, and modern web technologies. I love creating efficient, scalable applications that solve real-world problems.',
            email: 'joyreyesdimaculangan@gmail.com',
            phone: '+63 995 758 6652',
            location: 'Rosario, Batangas',
            profileImage: 'assets/images/profile.jpg',
            socialLinks: [
                { platform: 'LinkedIn', url: 'https://www.linkedin.com/in/joy-dimaculangan/', icon: 'fab fa-linkedin' },
                { platform: 'GitHub', url: 'https://github.com/joyreyesdimaculangan', icon: 'fab fa-github' },

            ]
        };

        // Mock projects
        const projects: Project[] = [
            {
                id: '1',
                title: 'A Reservation System with Prescriptive Analytics using Angular',
                description: 'A full-featured reservation system built with Angular, featuring user authentication, booking management, and analytics dashboard. Implements advanced state management with NgRx and follows the smart-dumb component architecture.',
                shortDescription: 'Full-featured reservation system with Angular and Node JS',
                technologies: ['Angular', 'TypeScript', 'SCSS', 'Node.js', 'PostgreSQL'],
                imageUrl: 'assets/images/ecommerce-project.jpg',
                githubUrl: 'https://github.com/joyreyesdimaculangan/wacky-dashboard-client',
                featured: true,
                completedDate: new Date('2024-03-15'),
                status: ProjectStatus.COMPLETED
            },
            {
                id: '2',
                title: 'An Inventory System using Laravel Filament',
                description: 'A responsive inventory management system built with Laravel and Filament, featuring real-time updates, user authentication, and role-based access control.',
                shortDescription: 'Inventory management system with Laravel and Filament',
                technologies: ['Laravel', 'Filament', 'PHP', 'MySQL'],
                imageUrl: 'assets/images/inventory-system.jpg',
                demoUrl: 'https://demo-inventory.example.com',
                featured: true,
                completedDate: new Date('2024-04-20'),
                status: ProjectStatus.COMPLETED
            },
            {
                id: '3',
                title: 'Dynamic Portfolio System using PHP Laravel',
                description: 'A clean, responsive portfolio system that showcases projects and skills. Features user authentication, project filtering, and a modern UI built with Tailwind CSS.',
                shortDescription: 'Responsive portfolio system with Laravel',
                technologies: ['PHP', 'MySQL', 'Tailwind CSS'],
                imageUrl: 'assets/images/portfolio-system.jpg',
                featured: false,
                completedDate: new Date('2024-04-10'),
                status: ProjectStatus.COMPLETED
            }
        ];

        // Mock skills
        const skills: Skill[] = [
            { id: '1', name: 'Angular', category: SkillCategory.FRONTEND, level: SkillLevel.EXPERT, yearsOfExperience: 4 },
            { id: '2', name: 'TypeScript', category: SkillCategory.FRONTEND, level: SkillLevel.EXPERT, yearsOfExperience: 4 },
            { id: '3', name: 'JavaScript', category: SkillCategory.FRONTEND, level: SkillLevel.EXPERT, yearsOfExperience: 5 },
            { id: '4', name: 'RxJS', category: SkillCategory.FRONTEND, level: SkillLevel.ADVANCED, yearsOfExperience: 3 },
            { id: '5', name: 'NgRx', category: SkillCategory.FRONTEND, level: SkillLevel.ADVANCED, yearsOfExperience: 2 },
            { id: '6', name: 'SCSS/CSS3', category: SkillCategory.FRONTEND, level: SkillLevel.ADVANCED, yearsOfExperience: 5 },
            { id: '7', name: 'Node.js', category: SkillCategory.BACKEND, level: SkillLevel.INTERMEDIATE, yearsOfExperience: 3 },
            { id: '8', name: 'Express.js', category: SkillCategory.BACKEND, level: SkillLevel.INTERMEDIATE, yearsOfExperience: 2 },
            { id: '9', name: 'MongoDB', category: SkillCategory.DATABASE, level: SkillLevel.INTERMEDIATE, yearsOfExperience: 2 },
            { id: '10', name: 'PostgreSQL', category: SkillCategory.DATABASE, level: SkillLevel.INTERMEDIATE, yearsOfExperience: 2 },
            { id: '11', name: 'Docker', category: SkillCategory.DEVOPS, level: SkillLevel.BEGINNER, yearsOfExperience: 1 },
            { id: '12', name: 'Git', category: SkillCategory.TOOLS, level: SkillLevel.ADVANCED, yearsOfExperience: 5 }
        ];

        // Mock experience
        const experience: Experience[] = [
            {
                id: '1',
                company: 'Tech Solutions Inc.',
                position: 'Senior Frontend Developer',
                startDate: new Date('2022-03-01'),
                description: 'Lead frontend development for enterprise applications using Angular and TypeScript. Mentor junior developers and establish coding standards.',
                technologies: ['Angular', 'TypeScript', 'NgRx', 'Angular Material', 'Jest'],
                achievements: [
                    'Reduced application load time by 40% through code splitting and lazy loading',
                    'Implemented comprehensive testing strategy increasing code coverage to 90%',
                    'Led migration from AngularJS to Angular 15 for legacy applications'
                ]
            },
            {
                id: '2',
                company: 'Digital Innovations LLC',
                position: 'Frontend Developer',
                startDate: new Date('2020-06-01'),
                endDate: new Date('2022-02-28'),
                description: 'Developed responsive web applications and collaborated with design and backend teams to deliver high-quality user experiences.',
                technologies: ['Angular', 'JavaScript', 'SCSS', 'Bootstrap', 'RESTful APIs'],
                achievements: [
                    'Built 5+ responsive web applications serving 10,000+ daily users',
                    'Improved code maintainability by implementing component-based architecture',
                    'Collaborated with UX team to improve user satisfaction scores by 25%'
                ]
            }
        ];

        // Mock education
        const education: Education[] = [
            {
                id: '1',
                institution: 'University of Technology',
                degree: 'Bachelor of Science',
                fieldOfStudy: 'Computer Science',
                startDate: new Date('2016-09-01'),
                endDate: new Date('2020-05-15'),
                gpa: 3.8,
                achievements: [
                    'Magna Cum Laude graduate',
                    'Dean\'s List for 6 semesters',
                    'President of Computer Science Student Association'
                ]
            }
        ];

        // Set the data using signals
        this._personalInfo.set(personalInfo);
        this._projects.set(projects);
        this._skills.set(skills);
        this._experience.set(experience);
        this._education.set(education);
    }
}