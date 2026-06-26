import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { first } from 'rxjs/operators';
import * as APP from '../../constant/app.const';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  providers: [AuthService, FormBuilder]
})

export class LoginComponent {
  loginForm: FormGroup;
  submitted = false;
  submittedOtp=false;
  forgotPW:FormGroup;
  public error: string;
  isOTPNotActive: boolean = true;
  notify:any;

  constructor(private formBuilder: FormBuilder, private http: HttpClient, private auth: AuthService, private router: Router, private spinnerService: Ng4LoadingSpinnerService) {
    if (this.auth.loggedIn) {
      this.router.navigate(['./dashboard']);
    }
  }

  ngOnInit() {
    this.loginForm = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', [Validators.required]]
    });

    this.forgotPW=this.formBuilder.group({
      email:['',Validators.required],
      number:['',Validators.required]
    })

  }

  get formValue() {
    console.log(this.loginForm.controls);
    return this.loginForm.controls;
  }

  get formValuereset(){
    return this.forgotPW.controls;
  }
  
  public submit() {
    this.submitted = true;
    if (this.loginForm.invalid) {
      return;
    }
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
        err => this.error = APP.CONSTANT.invalidLogin
      );
  }

  public resetOtp() {
    this.submittedOtp=true;
    this.notify = '';
    if (this.forgotPW.invalid) {
      return;
    }
    this.spinnerService.show();
    this.http.post('/resetOtp', {
      username:this.formValuereset.email.value,
      customerNumber:this.formValuereset.number.value
    })
      .subscribe(data => {
        this.spinnerService.hide();
        this.notify = "Send Otp....."
        this.router.navigate(['./resetOtp']);
      });
  }
  forgeotPW()
  {
   this.isOTPNotActive=false;
  }
  back(){
    this.isOTPNotActive=true;
  }
}