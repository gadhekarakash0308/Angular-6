import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { GetDataService } from '../../services/getdata.service';
import { isArray } from 'util';
import * as _ from "lodash";
import * as moment from 'moment';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { WindowRef } from '../../services/windowref.service';
import { Router} from '@angular/router';

@Component({
  selector: 'app-my-plan',
  templateUrl: './my-plan.component.html',
  styleUrls: ['./my-plan.component.css'],
  providers: [WindowRef]
})
export class MyPlanComponent implements OnInit {
  external: any = [];
  internal: any = [];
  error: any;
  currentObj: any;
  renewObj:any;
  getuser: any = JSON.parse(localStorage.getItem('user'));
  rzp1: any;
  options:any  = {
    key: "rzp_test_7K2QZ2qg1TXQva",
    amount: 0,
    name: "QEX Solutions",
    prefill: {
      name: this.getuser.name,
      email: this.getuser.username,
      contact: this.getuser.contact,
    },
    theme: {
      color: "green"
    },
    handler: this.renewSubscription.bind(this)
  }; 

  constructor(private router: Router, private winRef: WindowRef, private getDataService: GetDataService,private spinnerService: Ng4LoadingSpinnerService) {
    this.getCustomerInfo();
  }

  ngOnInit() {
  }

  public initPay(vehicle): void {
    this.renewDataObj(vehicle);
    this.options.amount = vehicle.subscription.totalAmount * 100;    
    this.rzp1 = new this.winRef.nativeWindow.Razorpay(this.options);
    this.rzp1.open();
  }

  getCustomerInfo() {
    this.error = '';
    this.spinnerService.show();
    this.getDataService.postData('/getMyPlans', { customerId: JSON.parse(localStorage.getItem('user')).customerId })
      .subscribe(
        (data: any) => {
          console.log(data);
          this.spinnerService.hide();
          if (data && data.externalReq && isArray(data.externalReq) &&
            data.internalReq && isArray(data.internalReq)) {
            this.external = data.externalReq.filter(object => {
              if (_.has(object, 'subscription') && _.has(object.subscription, 'status')) {
                return object;
              }
            });

            this.internal = data.internalReq.filter(object => {
              if (_.has(object, 'status')) {
                return object;
              }
            });
          }
        }),
      error => this.error = error;
  }

  getCurrentObj(value) {
    this.currentObj = value;
  }

  stopSubscription(vehicle) {
    this.error = '';
    this.spinnerService.show();
    this.getDataService.postData('/unSubscribePlan', {
      customerId: JSON.parse(localStorage.getItem('user')).customerId,
      number: this.currentObj.number,
      actualEndDate: moment().add(5, 'days'),
      planType: this.currentObj.subscription.planType,
      subscriptionId: this.currentObj.subscription.subscriptionId
    })
      .subscribe(
        (data: any) => {
          this.spinnerService.hide();          
          this.external = data.vehicle.filter(obj => obj.subscription );          
        }),
      error => this.error = error;
  }

  renewDataObj(value){
    this.renewObj=value
  }

  renewSubscription(paymentId){
    this.error = '';
    this.spinnerService.show();
    this.getDataService.postData('/renewPlan', {  
      username:JSON.parse(localStorage.getItem('user')).username,
      planType: this.renewObj.subscription.planType,
      totalAmount:this.renewObj.subscription.totalAmount,
      totalWash:this.renewObj.subscription.totalWash,
      number: this.renewObj.number,
      customerId: JSON.parse(localStorage.getItem('user')).customerId,
      paymentId: paymentId
     
    })
      .subscribe(
        (data: any) => {
          this.spinnerService.hide();                   
          alert(data.message);
          location.reload();
        }),
      error => this.error = error;
  }

}
