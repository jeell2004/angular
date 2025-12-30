import { Component } from '@angular/core';

@Component({
  selector: 'app-counterapp',
  imports: [],
  templateUrl: './counterapp.html',
  styleUrl: './counterapp.css',
})
export class Counterapp {
count = 0;
increment() {
  this.count++;
}
decrement() {
  if (this.count > 0){

    this.count--;
  }else{

    console.log("count is zero");
  }
    
}
reset(){
  this.count = 0
}
}
