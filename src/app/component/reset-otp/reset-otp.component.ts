import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { first } from 'rxjs/operators';
import * as APP from '../../constant/app.const';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-reset-otp',
  templateUrl: './reset-otp.component.html',
  styleUrls: ['./reset-otp.component.css'],
  providers: [AuthService, FormBuilder]
})
export class ResetOtpComponent implements OnInit {
  submittedOtp=false;
  forgotPW:FormGroup;
  notify:any;
  constructor(private formBuilder: FormBuilder, private http: HttpClient, private auth: AuthService, private router: Router, private spinnerService: Ng4LoadingSpinnerService) { }

  ngOnInit() {
    this.forgotPW=this.formBuilder.group({
      password:['',Validators.required],
      email:['',Validators.required],
      otp:['',Validators.required]
    })
  }

  get formValuereset(){
    return this.forgotPW.controls;
  }

  public confirmOtp() {
    this.submittedOtp=true;
    this.notify = '';
    if (this.forgotPW.invalid) {
      return;
    }
    this.spinnerService.show();
    this.http.post('/changePassword', {
      password:this.formValuereset.password.value,
      username:this.formValuereset.email.value,
      otp:this.formValuereset.otp.value
    })
      .subscribe(data => {
        this.spinnerService.hide();
        this.notify = "Password Updated....."
      });
  }

}
