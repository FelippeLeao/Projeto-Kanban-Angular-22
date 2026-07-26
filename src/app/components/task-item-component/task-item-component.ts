import { Component, computed, input, inject } from '@angular/core';
import { TaskItem } from '../../models/task-item.model';
import { TaskService } from '../../services/task-service';

@Component({
  selector: 'app-task-item-component',
  imports: [],
  templateUrl: './task-item-component.html',
  styleUrl: './task-item-component.css',
})
export class TaskItemComponent {
  taskItem = input.required<TaskItem>();
  statusValues = ['To Do', 'In Progress', 'Completed'];
  taskService = inject(TaskService);

  action = computed(() => {
    const taskItemValue = this.taskItem();

    return this.statusValues.filter(x => taskItemValue.status !== x); 
  });

  markAs(text: string, updatedStatus: string){
    this.taskService.markAsStatus(text, updatedStatus);
  }
}
