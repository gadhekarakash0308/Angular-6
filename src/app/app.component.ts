import { Component } from '@angular/core';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  constructor(public auth: AuthService) { } 

  /* logout() {
    this.auth.logout();    
  }   */

  readonly VAPID_PUBLIC_KEY = 
  "BJiQPZkbr6BO-6Zm550ab30zzyv_Kj9J-YboLt6fqmZvpmQ-tWv51t9-K7oawL3F0XhP7GLv-vJl5SOsxShmhqg";
}