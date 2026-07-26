import { Component, computed, inject } from '@angular/core';
import { TaskForm } from './components/task-form/task-form';
import { TaskList } from "./components/task-list/task-list";
import { TaskService } from './services/task-service';

@Component({
  selector: 'app-root',
  imports: [TaskForm, TaskList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  taskService = inject(TaskService);

  private tasks = this.taskService.tasks;

  toDoItems = computed(() => {
    const tasks = this.tasks();
    return tasks.filter(x => x.status === 'To Do');
  });

  inProgressItems = computed(() => {
    const tasks = this.tasks();
    return tasks.filter(x => x.status === 'In Progress');
  }); 

  completedItems = computed(() => {
    const tasks = this.tasks();
    return tasks.filter(x => x.status === 'Completed');
  });
  
}