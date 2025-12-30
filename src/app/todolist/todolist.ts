import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todolist',
  imports: [FormsModule],
  templateUrl: './todolist.html',
  styleUrl: './todolist.css',
})
export class Todolist {
 task = '';
  tasklist: string[] = [];

  ngOnInit() {
    const savedTasks = sessionStorage.getItem('tasklist');
    if (savedTasks) {
      this.tasklist = JSON.parse(savedTasks);
    }
  }

  addtask() {
    if (this.task.trim() === '') return;

    this.tasklist.push(this.task);
    sessionStorage.setItem('tasklist', JSON.stringify(this.tasklist));
    this.task = '';
  }
  deletetask(index: number) {
    this.tasklist.splice(index, 1);
    sessionStorage.setItem('tasklist', JSON.stringify(this.tasklist));
  }
}
