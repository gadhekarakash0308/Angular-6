import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import * as _ from "lodash";
import { Router } from '@angular/router';
import * as APP from '../../constant/app.const';
import { AuthService } from '../../services/auth.service';
import { GetDataService } from '../../services/getdata.service';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';


@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
  providers: [GetDataService]
})

export class DashboardComponent implements OnInit {
  setData: any = [];
  public user: any = {};
  error: string = '';
  walletInfo:any = {walletAmout:0};
  history:boolean = false;
  Password:any;
  notify:any;
  notifyList:any;
  constructor(private spinnerService: Ng4LoadingSpinnerService,private http: HttpClient, private router: Router, public auth: AuthService, public getDataService:GetDataService) {
    this.getUserActions(); 
  }

  ngOnInit() { }

  getUserActions() {
    let currentRoute = this.router.url.split('/')[2];
    this.http.get(APP.CONSTANT.getUserActions)
      .subscribe(
        (data) => {
          if (_.has(data, 'list') && _.has(data, 'user')) {
            this.setData = data['list'];
            this.user = data['user'];
            localStorage.setItem('user',JSON.stringify(this.user));
            if (_.findIndex(this.setData, { 'routerLink': currentRoute }) == -1 && currentRoute != 'detail') {
              this.router.navigate([APP.CONSTANT.navUser], { replaceUrl: true });
            }
          }

          this.getNotifyList();
        }, error => {
          console.log(error);
          if(error['statusText'] == APP.CONSTANT.unauthorised){
            this.auth.logout();
          }
        }
      );
  }

  getWallet(){
    this.history = false;
    this.http.post('/wallet', {customerId: JSON.parse(localStorage.getItem('user')).customerId})
      .subscribe(
        (data) => {
          if (data) {
            this.walletInfo = data;
          }
        }, error => {
          console.log(error);          
        }
      );
  }

  getNotifyList(){
    this.http.post('/getNotifyList', {customerId: JSON.parse(localStorage.getItem('user')).customerId})
      .subscribe(
        (data) => {
          if (data) {
            this.notifyList = data;
          }
        }, error => {
          console.log(error);          
        }
      );
  }

  notification(){
    this.getNotifyList();
  }

  newPassword() {
    this.notify = '';
    this.spinnerService.show();
    this.http.post('/changePassword', {
      password:this.Password,
      username:JSON.parse(localStorage.getItem('user')).username
    })
      .subscribe(data => {
        this.spinnerService.hide();
        console.log('response', data);
        this.notify = "Password Updated.."
      });
  }
  clear(){
    this.Password="";
    this.notify = '';
  }

  logout() {
    this.auth.logout();    
  }  

}
