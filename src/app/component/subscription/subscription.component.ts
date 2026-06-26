import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { GetDataService } from '../../services/getdata.service';
import { Router } from '@angular/router';
import { isArray } from 'util';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import * as moment from 'moment';
import * as _ from "lodash";
import { WindowRef } from '../../services/windowref.service';

@Component({
  selector: 'app-subscription',
  templateUrl: './subscription.component.html',
  styleUrls: ['./subscription.component.css'],
  providers: [GetDataService, FormBuilder, WindowRef]
})
export class SubscriptionComponent implements OnInit {
  submitted = false;
  subscriptionForm: any;
  error: any;
  vehicleAdded: any = [];
  timeZoneObj: any = [];
  time: any=[];
  timeZone:any;
  total: number = 0;
  theHtmlString: any;
  isNotactive: boolean = true;
  editVehicleobj: any = { number: '' };
  getPlan: any = JSON.parse(localStorage.getItem('plan'));
  getuser: any = JSON.parse(localStorage.getItem('user'));
  brand: any;
  model: any;
  notify: string = '';
  flag: boolean = false;
  slot:any;
  slotTimesDD:any;
  timeZoneDD:any;
  constructor(private winRef: WindowRef, private formbuilder: FormBuilder, private router: Router, private getDataService: GetDataService, private spinnerService: Ng4LoadingSpinnerService) {
    this.subscribe();
    this.DD();
  }

  rzp1: any;
  options: any = {
    //key: "rzp_live_WG9ujYhIPPgWcK", //live
    key: "rzp_test_7K2QZ2qg1TXQva",
    amount: 0,
    name: "CAR CURO",
    prefill: {
      name: this.getuser.name,
      email: this.getuser.username,
      contact: this.getuser.contact,
    },
    theme: {
      color: "green"
    },
    handler: this.subscribePlan.bind(this)
  };

  ngOnInit() {
    this.subscriptionForm = this.formbuilder.group({
      planType: ['', Validators.required],
      vehicleType: [{}],
      vehicleNumber: ['', Validators.required],
      totalWash: ['', Validators.required],
      total: ['', Validators.required],
      slot:['',],
      timeZone:['',]
    });
  }

  public initPay(): void {
    this.options.amount = this.total * 100;
    this.rzp1 = new this.winRef.nativeWindow.Razorpay(this.options);
    this.rzp1.open();
  }

  get formValue() {
    return this.subscriptionForm.controls;
  }

  DD() {
    this.spinnerService.show();
    this.getDataService.getData('/getDD')
      .subscribe(data => {
        console.log('response', data);
        this.slot = data['profile'];
        this.slotTimesDD = data['profile'].slotTimes;
        this.timeZoneDD=data['profile'].timeZone;
        this.spinnerService.hide();
      });
  }

  changeSlot(event) {
    if (this.formValue.slot.value.id == 'empty') {
      this.timeZoneObj = [{ id: 'empty', zone: "Select" }];
    } else {
      this.timeZoneObj = this.slot.timeZone.filter(obj => obj.bindslot === this.formValue.slot.value.id);
      this.timeZoneObj.unshift({ id: 'empty', zone: "Select" });
    }
  }

  changeVehicle(event) {
    this.error = '';
    this.total = 0;
    this.editVehicleobj = this.vehicleAdded.find(obj => obj.number === event.target.value);
    if (this.subscribeConfirm(this.editVehicleobj)) {
      return;
    }
    this.total = this.getPlan[this.editVehicleobj.vtype.id] * this.getPlan.total;
  }

  subscribe() {
    this.submitted = true;
    this.error = '';
    this.spinnerService.show();
    this.getDataService.getData('/getCustomerInfo')
      .subscribe(
        (data: any) => {
          this.spinnerService.hide();
          if (data && data.vehicle && isArray(data.vehicle)) {
            this.vehicleAdded = data.vehicle;
          }
        }
      )
  }

  subscribePlan(response) {
    this.error = '';
    if (this.subscribeConfirm(this.editVehicleobj)) {
      return;
    }
    if (_.has(this.editVehicleobj, 'subscription') && this.getPlan.total > 1) {
      this.getWallet(this.editVehicleobj, response);
    } else if (!_.has(this.editVehicleobj, 'subscription') && this.getPlan.total > 1) {
      this.callSubscribe(this.editVehicleobj, response);
    } else if (_.has(this.editVehicleobj, 'subscription') && this.getPlan.total == 1) {
      this.callSubscribe(this.editVehicleobj, response);
    }
  }

  callSubscribe(obj, paymentId) {
    this.spinnerService.show();
    this.getDataService.postData('/subscribePlan', {
      username: this.getuser.username,
      customerId: this.getuser.customerId,
      subs: {
        planType: this.getPlan.type,
        number: obj.number,
        model: obj.model,
        parking: obj.parking, 
        totalAmount: this.total,
        totalWash: this.getPlan.total,
        totalRemainingWash: this.getPlan.total,
        time: this.formValue.slot.value,
        timeSlot:this.formValue.timeZone.value,
        costperwash: this.getPlan[this.editVehicleobj.vtype.id],
        modifiedAt: new Date(),
        expectedStartDate: moment().add(5, 'days'),
        expectedEndDate: null,
        actualStartDate: null,
        actualEndDate: null,
        status: 'Pending',
        payment: "Paid",
        paymentId: paymentId.razorpay_payment_id,
      }
    })
      .subscribe(
        (data: any) => {
          this.spinnerService.hide();
          console.log(data);
          this.notify = "Plan Subscribed..!!"
          this.router.navigate(['./dashboard']);
          alert('Plan Subscribed..!!');
        },
        error => this.error = error
      );
  }

  subscribeConfirm(obj) {
    this.isNotactive = true;
    this.error = '';
    if (obj.subscription && this.getPlan.type.toLowerCase() === obj.subscription.planType.toLowerCase()) {
      this.error = 'You Already Subscribed this plan';
      return true;
    } else if ((this.getPlan.type.toLowerCase() === 'internal' || this.getPlan.type.toLowerCase() === 'extra') && !_.has(obj, 'subscription')) {
      this.error = 'You Cannot Raise Internal request for this vehicle, As you have not subscribed for Daily or Alternate Plan';
      return true;
    } else if (obj.number == "" || this.formValue.slot.value == "" || this.formValue.timeZone.value=="") {
      this.error = "Please validate approriate Vehicle or Time of Service is Filled";
      return;
    }
    this.isNotactive = false;
  }

  back() {
    this.router.navigate(['/dashboard/user']);
  }

  getWallet(obj, paymentId) {
    this.getDataService.postData('/wallet', { customerId: JSON.parse(localStorage.getItem('user')).customerId })
      .subscribe(
        (data) => {
          if (data) {
            if (obj.subscription.totalAmount < data['walletAmount']) {
              this.callSubscribe(obj, paymentId);
            }
          }
        }, error => {
          console.log(error);
        }
      );
  }

  compareFn(c1, c2): boolean {
    return c1 && c2 ? c1.id === c2.id : c1 === c2;
  }

}