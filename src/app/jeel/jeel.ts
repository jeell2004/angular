import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Api } from '../services/api';

@Component({
  selector: 'app-jeel',
  imports: [FormsModule],
  templateUrl: './jeel.html',
  styleUrl: './jeel.css',
})
export class Jeel {
  userdata1 : any;
  constructor(private userdata: Api) {}
  ngOnInit() {
    this.userdata.getdata().subscribe((data) => {
      console.log(data);
      this.userdata1 = data;
      
    });
  }
 jeel1 =  function jeel() {
 console.log('jeel'); 
}
fullname: string = "";
}
