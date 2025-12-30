import { Component,  signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Jeel } from './jeel/jeel';
import { Counterapp } from './counterapp/counterapp';
import { Event } from './event/event';
import { Todolist } from './todolist/todolist';
import { Directive } from './directive/directive';
import { Postapi } from './postapi/postapi';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Jeel,Counterapp,Event,Todolist,Directive,Postapi],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title="jeel limbani"
}
