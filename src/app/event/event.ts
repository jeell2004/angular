import { Component } from '@angular/core';

@Component({
  selector: 'app-event',
  imports: [],
  templateUrl: './event.html',
  styleUrl: './event.css',
})
export class Event {
  users :string[]= ["jeel","limbani","mohamed","abdoulaye","amine"];
event1(event:any){
console.log( `event type is this`, event.type);

  alert('hello')
}
username:string="";
displayname:string="";
showname(){
  this.displayname=this.username; 
}
input(event:any){
  console.log(event.target.value);
  this.username=event.target.value
}
}
