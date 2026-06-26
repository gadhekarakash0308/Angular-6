import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { GetDataService } from '../../services/getdata.service';
import { AuthService } from '../../services/auth.service';
import { first } from 'rxjs/operators';
import { Router } from '@angular/router';
import * as APP from '../../constant/app.const';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.css'],
  providers: [GetDataService, FormBuilder]
})
export class SignUpComponent implements OnInit {
  registerForm: FormGroup;
  otpForm: FormGroup;
  submitted = false;
  isOTPNotActive: boolean = true;
  error: any;
  notify: any;
  constructor(private formBuilder: FormBuilder, private getDataService: GetDataService, private router: Router, private auth: AuthService, private spinnerService: Ng4LoadingSpinnerService) {
  }

  ngOnInit() {
    this.registerForm = this.formBuilder.group({
      name: ['', Validators.required],
      username: ['', Validators.required],
      customerNumber: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(10)]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
    this.otpForm = this.formBuilder.group({
      otp: [''],
    });
  }

  get formValue() {
    console.log(this.registerForm.controls);
    return this.registerForm.controls;
  }

  get otpValue() {
    console.log(this.otpForm.controls);
    return this.otpForm.controls;
  }

  register() {
    this.submitted = true;

    if (this.registerForm.invalid) {
      return;
    }
    this.clearNotify();
    this.spinnerService.show();
    this.getDataService.postData('/register', { username: this.formValue.username.value, customerNumber: this.formValue.customerNumber.value })
      .subscribe(
        (data: any) => {
          console.log(data);
          this.spinnerService.hide();
          switch (data.message) {
            case "User Already Registered":
              this.error = data.message;
              break;
            case "success":
              this.notify = "OTP sent to your email"
              this.isOTPNotActive = false;
              break;
          }
        },
        error => this.error = error
      );
  }
  submit() {
    this.clearNotify();
    this.spinnerService.show();
    this.getDataService.postData('/confirm', {
      name: this.formValue.name.value,
      password: this.formValue.password.value,
      username: this.formValue.username.value,
      customerNumber: this.formValue.customerNumber.value,
      otp: this.otpValue.otp.value
    })
      .subscribe(
        (data: any) => {
          console.log(data);
          switch (data.message) {
            case "Something Went Wrong":
            case "Invalid OTP":
              this.spinnerService.hide();
              this.error = data.message;
              break;
            case "Registration Succesful":
              this.notify = data.message;
              setTimeout(() => {
                if (this.formValue.username.value && this.formValue.password.value) {
                  this.spinnerService.show();
                  this.auth.login(this.formValue.username.value, this.formValue.password.value)
                    .pipe(first())
                    .subscribe(
                      result => {
                        setTimeout(() => {
                          this.spinnerService.hide();
                          if (result) {
                            this.router.navigate(['./dashboard']);
                          } else {
                            this.error = APP.CONSTANT.invalidLogin;
                          }
                        }, 1000)
                      },
                      err => {
                        this.spinnerService.hide();
                        this.error = APP.CONSTANT.invalidLogin;
                      }
                    );
                } else {
                  this.error = APP.CONSTANT.invalidLogin;
                }
              }, 1000);

              break;
          }
        },
        error => this.error = error
      );
  }

  clearNotify() {
    this.notify = '';
    this.error = '';
  }

}
