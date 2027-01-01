import { Component, afterNextRender, inject } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { ContactComponent } from './components/contact.component';
import { ExperienceComponent } from './components/experience.component';
import { FooterComponent } from './components/footer.component';
import { HeaderComponent } from './components/header.component';
import { HeroComponent } from './components/hero.component';
import { ProjectsComponent } from './components/projects.component';
import { SkillsComponent } from './components/skills.component';
import { MotionService } from './services/motion.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    TranslateModule,
    HeaderComponent,
    HeroComponent,
    ProjectsComponent,
    ExperienceComponent,
    SkillsComponent,
    ContactComponent,
    FooterComponent,
  ],
  template: `
    <a class="skip-link" href="#main">{{ 'meta.skip' | translate }}</a>
    <app-header />
    <main id="main" tabindex="-1">
      <app-hero />
      <app-projects />
      <app-experience />
      <app-skills />
      <app-contact />
    </main>
    <app-footer />
  `,
})
export class AppComponent {
  constructor() {
    const motion = inject(MotionService);
    afterNextRender(() => motion.start());
  }
}
