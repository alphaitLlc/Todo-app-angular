import { Component } from '@angular/core';
import { ListComponent } from './list'; // Note: Changed to ListComponent

@Component({
  selector: 'app-root',
  standalone: true, // Required when using imports
  imports: [ListComponent], // Import the component class
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App{
  title = 'todo-app'; // Removed unnecessary parentheses
}