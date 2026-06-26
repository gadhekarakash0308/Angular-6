import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { GetDataService } from '../../services/getdata.service';
import * as _ from "lodash";
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';

@Component({
  selector: 'app-customer-referral',
  templateUrl: './customer-referral.component.html',
  styleUrls: ['./customer-referral.component.css']
})
export class CustomerReferralComponent implements OnInit {
  referralForm: FormGroup;
  submitted = false;
  error: any;
  notify: any;
  user: any;
  constructor(private formBuilder: FormBuilder, private getDataService: GetDataService, private spinnerService: Ng4LoadingSpinnerService) {
    this.user = JSON.parse(localStorage.getItem('user'))
  }

  ngOnInit() {
    this.referralForm = this.formBuilder.group({
      referralName: ['', Validators.required],
      referralEmail: ['', Validators.required],
      referralContact: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(10)]],
    });
  }
  get formValue() {
    console.log(this.referralForm.controls);
    return this.referralForm.controls;
  }

  referral() {
    this.notify = '';
    this.submitted = true;
    if (this.referralForm.invalid) { return; }
    this.spinnerService.show();
    this.getDataService.postData('/referCustomer', {
      name: this.formValue.referralName.value,
      email: this.formValue.referralEmail.value,
      contact: this.formValue.referralContact.value,
      referredBy: this.user.username
    }).subscribe(
      (data: any) => {
        this.spinnerService.hide();
        this.notify = "Reffered Customer Successfully..";
      })
  }

}
