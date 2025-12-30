import { Component } from '@angular/core';
import { Api } from '../services/api';
import { FormsModule } from '@angular/forms';
import { Userdata } from '../interface/userdata';

@Component({
  selector: 'app-postapi',
  imports: [FormsModule  ],
  templateUrl: './postapi.html',
  styleUrl: './postapi.css',
})
export class Postapi {
  userdata1 : any;
  selecteddata : Userdata | undefined;
  constructor(private userdata: Api) {}
  ngOnInit() {
    this.getuserdata();
  }
  getuserdata(){
    this.userdata.getdata().subscribe((data) => {
      console.log(data);
      this.userdata1 = data;
      
    });
  }
  postdata(data:any){
   if(!this.selecteddata){
    this.userdata.postdata(data).subscribe((data) => {
    if(data){
      this.getuserdata();
    } 
    // console.log(data);
   })
   }
   else{
   const id = this.selecteddata.id;
   this.userdata.updateuser(data).subscribe((data) => {
    if(data){
      this.getuserdata();
      
    } 
    // console.log(data);
   })
    
   }
  }
deleteuser(id:any){
 this.userdata.deleteuser(id).subscribe((data) => {
    if(data){
      this.getuserdata();
    } 
    // console.log(data);
   })
  
}
getselectdata(id:any){
  this.userdata.getselectdata(id).subscribe((data) => {
    this.selecteddata=data
    console.log(data);
   })
  }
}