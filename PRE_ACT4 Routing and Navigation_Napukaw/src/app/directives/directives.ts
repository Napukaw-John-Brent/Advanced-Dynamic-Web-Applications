import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Proficiency } from '../proficiency';

@Component({
  selector: 'app-directives',
  imports: [FormsModule],
  templateUrl: './directives.html',
  styleUrl: './directives.css'
})
export class Directives {
  // @if
  showProjects = true;

  // @for (newest first, so the first one gets the "Latest" tag)
  projects = [
    { name: "Dishcovery - Gourmet Menu", tech: 'Vercel, MongoDB' },
    { name: 'Black 8 Auto Spa Digital Queue Management System', tech: 'Systems analysis and design, Vercel' },
    { name: 'Code Geeks Website', tech: 'WordPress, Elementor and SEO' },
    { name: 'Back End Microservices (freeCodeCamp)', tech: 'Node.js and Express' }
  ];

  // @switch
  selectedLevel = 'All';
  proficiencies: Proficiency[] = [
    { tool: 'Visual Studio Code', category: 'Development Tools', level: 'Advanced' },
    { tool: 'Git and GitHub', category: 'Development Tools', level: 'Intermediate' },
    { tool: 'Node.js and npm', category: 'Development Tools', level: 'Intermediate' },
    { tool: 'Angular CLI', category: 'Development Tools', level: 'Beginner' },
    { tool: 'Express.js', category: 'Back End and Databases', level: 'Intermediate' },
    { tool: 'MongoDB', category: 'Back End and Databases', level: 'Intermediate' },
    { tool: 'SQL', category: 'Back End and Databases', level: 'Intermediate' },
    { tool: 'WordPress and Elementor', category: 'Web and Design', level: 'Intermediate' },
    { tool: 'Canva', category: 'Web and Design', level: 'Advanced' },
    { tool: 'Wireshark', category: 'Security and Networking', level: 'Beginner' },
    { tool: 'Ethical hacking tools and terms', category: 'Security and Networking', level: 'Beginner' }
  ];

  toggleProjects() {
    this.showProjects = !this.showProjects;
  }

  filteredProficiencies() {
    if (this.selectedLevel === 'All') {
      return this.proficiencies;
    }
    return this.proficiencies.filter(item => item.level === this.selectedLevel);
  }
}
