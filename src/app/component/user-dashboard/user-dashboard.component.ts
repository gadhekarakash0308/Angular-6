import { Component, OnInit } from '@angular/core';
import { GetDataService } from '../../services/getdata.service';
/* import * as moment from 'moment';
import { Key } from 'selenium-webdriver'; */
import { Router } from '@angular/router';
import { json } from 'body-parser';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.css'],
  providers: [GetDataService]
})
export class UserDashboardComponent implements OnInit {
  plan: string = '';
  error: string = '';
  dashboard: any = [ ]
  constructor(private getDataService: GetDataService, private router: Router) {
    this.getSubscription();
  }

  getSubscription() {
    this.error = '';
    this.getDataService.getData('/getSubscription')
      .subscribe(
        (data: any) => {
          console.log(data);
          if (data) {
            this.dashboard = data;
          }
        }),
      error => this.error = error
  }

  ngOnInit() {}

  routePlan(dashboardView) {
    localStorage.setItem('plan',JSON.stringify(dashboardView));
    this.router.navigate(['./dashboard/subscription']);
  }

}
