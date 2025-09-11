import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { StudentComponent } from './services/student.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HttpClientModule, StudentComponent],
  template: ` <app-student></app-student> `,
})
export class App {
  protected readonly title = signal('my-first-angular-app');
}
