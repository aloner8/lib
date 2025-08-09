import { Component, signal } from '@angular/core';
import { DynamicForm } from "dynamic-form";

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('lib');
}
