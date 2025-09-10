import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { StudentComponent } from './services/student.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HttpClientModule, StudentComponent],
  template: `
    <h1 class="text-center">Welcome to Angular new!</h1>
    <app-student></app-student>
  `,
})
export class App {
  protected readonly title = signal('my-first-angular-app');
}
