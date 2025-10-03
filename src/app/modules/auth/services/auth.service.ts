import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient, private router:Router) { }
  register(data: any): Observable<any>{
    return this.http.post(environment.apiUrl + 'auth/signup', data)
  }
  login(data: any):Observable<any>{
    return this.http.post(environment.apiUrl+'auth/signin', data)
  }
  saveToken(token: string){
    if (typeof window != 'undefined'){
    localStorage.setItem('token',token)
    }
  }
  getToken(): string | null{
    if (typeof window != 'undefined'){
    return localStorage.getItem('token')
    } else{
      return null
    }
  }
  isLoggedIn(): boolean{
    return !! this.getToken()
  }
  logout(){
    if (typeof window!='undefined') {
      this.router.navigate(['/auth/login'])
      localStorage.clear()
    }
  }
}


