import { NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-directive',
  imports: [NgFor],
  templateUrl: './directive.html',
  styleUrl: './directive.css',
})
export class Directive {
studentdata = [
  {
    id: 1,
    name: 'limbani',
    age: 20,
    course: {
      subject1 :"maths",
      subject2 :"physics",
      subject3 :"chemistry",
      
    },
  },
  {
    id: 2,
    name: 'suresh',
    age: 20,
    course: {
      subject1 :"biology",
      subject2 :"physics",
      subject3 :"chemistry",
      
    },
  
}];
}
