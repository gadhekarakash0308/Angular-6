import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as _ from "lodash";
import { Router } from '@angular/router';

@Injectable()
export class AuthService {
  actionData: any = [];
  constructor(private http: HttpClient, private router: Router) { }

  login(username: string, password: string): Observable<boolean> {
    return this.http.post<{ token: string }>('/auth', { username: username, password: password })
      .pipe(
        map(result => {
            if (_.has(result, 'message')) {
                return false;
            } else {
                localStorage.setItem('access_token', result.token);
                return true;
            }
        })
      );
  } 

  logout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('plan');
    localStorage.removeItem('user');
    this.router.navigate(['login']);
  }

  public get loggedIn(): boolean {
    return (localStorage.getItem('access_token') !== null);
  }
}