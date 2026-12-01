import { Component } from '@angular/core';
import { Header } from '../header/header';
import { ProfileCard } from '../profile-card/profile-card';
import { Skills } from '../skills/skills';
import { Footer } from '../footer/footer';
import { Proficiency } from '../proficiency';

@Component({
  selector: 'app-home',
  imports: [Header, ProfileCard, Skills, Footer],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  // The Home page owns all CV data and passes it down to the children.
  fullName = 'John Brent Napukaw';
  location = 'Magalang, Pampanga';
  email = 'jcnapukaw.codegeeks@gmail.com';
  phone = '0991 972 4710';

  profile =
    'My goal is to become a well-rounded web developer who can build a complete product, from the interface a visitor sees to the server and database behind it. ' +
    'Right now I am strengthening my front-end skills with Angular and TypeScript while learning back-end development with Node.js and Express. ' +
    'Studying cybersecurity alongside web development has taught me to think about how an application could be attacked before I ship it, so I want to build sites that are secure as well as good-looking. ' +
    'I also teach and plan web development events with Code Geeks, which keeps me practicing what I learn. ' +
    'In the next few years, I hope to work on real client projects and grow into a confident full-stack developer.';

  skills = [
    'HTML, CSS and JavaScript',
    'TypeScript',
    'Angular',
    'Node.js and Express',
    'MongoDB and SQL databases',
    'Python',
    'Java',
    'WordPress and Elementor',
    'Git and GitHub',
    'Cybersecurity and network analysis'
  ];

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

  message = 'Click any skill above to select it.';

  // Runs when the Skills component emits a skillSelected event.
  onSkillSelected(skill: string) {
    this.message = `You selected: ${skill}`;
  }
}
