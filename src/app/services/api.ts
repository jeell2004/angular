import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Userdata } from '../interface/userdata';

@Injectable({
  providedIn: 'root',
})
export class Api {
  constructor( private http:HttpClient) {}
  getdata():Observable<Userdata[]> {
    return this.http.get<Userdata[]>('http://localhost:3000/users')
  }
  postdata(data:Userdata):Observable<Userdata> {
    return this.http.post<Userdata>('http://localhost:3000/users',data)
  }
  deleteuser(id:number):Observable<Userdata> {
    return this.http.delete<Userdata>(`http://localhost:3000/users/${id}`)
  }
  getselectdata(id:number):Observable<Userdata> {
    return this.http.get<Userdata>(`http://localhost:3000/users/${id}`)
  }
  updateuser(data:Userdata):Observable<Userdata> {
    return this.http.put<Userdata>(`http://localhost:3000/users/${data.id}`,data)
  }
}
