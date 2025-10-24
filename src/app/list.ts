import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
interface Task {
  title: string;
  isCompleted: boolean;
}

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div>
      <input
        type="text"
        [(ngModel)]="newTaskTitle"
        placeholder="Enter task title"
        (keyup.enter)="addTask()"
      >
      <button (click)="addTask()">Ajouter</button>
    </div>

    <ul>
      <li *ngFor="let task of tasks; let i = index">
        {{ task.title }} -
        <button (click)="toggleTaskCompletion(i)">
          {{ task.isCompleted ? '✓ Completed' : '✗ Incomplete' }}
        </button>
        <button (click)="removeTask(i)">×</button>
      </li>
    </ul>
  `,
  styles: [`
    ul {
      list-style: none;
      padding: 0;
    }
    li {
      margin: 8px 0;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    button {
      cursor: pointer;
    }
  `]
})
export class ListComponent {
  tasks: Task[] = [];
  newTaskTitle: string = '';

  @Input() title: string = '';
  @Input() isCompleted: boolean = false;
  @Output() titleChanged = new EventEmitter<string>();
  @Output() completionChanged = new EventEmitter<boolean>();

  addTask() {
    if (this.newTaskTitle.trim()) {
      this.tasks.push({
        title: this.newTaskTitle,
        isCompleted: false
      });
      this.newTaskTitle = ''; // Clear input after adding
      console.log('Task added:', this.tasks);
    }
  }

  removeTask(index: number) {
    this.tasks.splice(index, 1);
  }

  toggleTaskCompletion(index: number) {
    this.tasks[index].isCompleted = !this.tasks[index].isCompleted;
  }

  changeTitle(event: Event) {
    const target = event.target as HTMLInputElement;
    this.title = target.value;
    this.titleChanged.emit(this.title);
  }

  toggleIsCompleted() {
    this.isCompleted = !this.isCompleted;
    this.completionChanged.emit(this.isCompleted);
  }
}
