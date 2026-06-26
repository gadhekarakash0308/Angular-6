import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators,FormGroupName } from '@angular/forms';
import { GetDataService } from '../../services/getdata.service';
import * as _ from "lodash";

@Component({
  selector: 'app-edit-profile',
  templateUrl: './edit-profile.component.html',
  styleUrls: ['./edit-profile.component.css'],
  providers: [GetDataService]

})
export class EditProfileComponent implements OnInit {
  updateForm: FormGroup;
  submitted = false;
  error: any;
  notify: any;
  fileupload: any;
  fileurl: any = 'uploads/logo.png';
  user: any;
  area: any;
  society: any;
  gpsLocation:any;
  obj:any;

  constructor(private formBuilder: FormBuilder, private getDataService: GetDataService) {
    this.getDataService.getData('/getDD')
      .subscribe(
        (data: any) => {
          console.log(data);
          this.obj = data['profile'];
          this.getCustomerInfo();                           
        }),
      error => this.error = error   
  }

  ngOnInit() {
    this.user = JSON.parse(localStorage.getItem('user'));
    this.updateForm = this.formBuilder.group({
      name: ['', Validators.required],
      username: ['', Validators.required],
      contact: ['', [Validators.required, Validators.minLength(10),Validators.maxLength(10)]],
      address: this.formBuilder.group({
        houseNumber: ['', Validators.required],
        city: ['empty', Validators.required],
        area: ['empty', Validators.required],
        society: ['empty', Validators.required],
        landmark: ['', Validators.required],
        parkingNumber: ['', Validators.required],
      })
    })
  }

  get profileValue() {
    return this.updateForm.controls;
  }

  compareFn(c1, c2): boolean {
    return c1 && c2 ? c1.id === c2.id : c1 === c2;
  }

  changeCity(event) {
    if (this.profileValue.address.value.city.id == 'empty') {
      this.area = [{ id: 'empty', area: "Select" }];
      this.society = [{ id: 'empty', society: "Select" }];
    } else {      
      this.area = this.obj.area.filter(obj => obj.bindcity === parseInt(this.profileValue.address.value.city.id));      
      this.area.unshift({ id: 'empty', area: "Select" });
      this.society = [{ id: 'empty', society: "Select" }];
    }
  }

  changeArea(event) {
    if (this.profileValue.address.value.area.id == 'empty') {
      this.society = [{ id: 'empty', society: "Select" }]
    } else {      
      this.society = this.obj.society.filter(obj => obj.bindarea === parseInt(this.profileValue.address.value.area.id));
      this.society.unshift({ id: 'empty', society: "Select" });
    }
  }

  changeSociety(event) {
    this.gpsLocation = this.profileValue.address.value.society.gpslocation;
  }

  getCustomerInfo() {
    this.error = '';
    this.notify = '';
    this.getDataService.getData('/getCustomerInfo')
      .subscribe(
        (data: any) => {
          console.log(data);
          if (data){
            if(_.has(data, 'address') && _.has(data.address, 'city') && _.has(data.address.city, 'id')
             && _.has(data.address, 'area') && _.has(data.address.area, 'id')){
              this.area = this.obj.area.filter(obj => obj.bindcity === parseInt(data.address.city.id));
              this.society = this.obj.society.filter(obj => obj.bindarea === parseInt(data.address.area.id));
            }
          }          
            this.fileurl = data.image ? data.image : 'uploads/logo.png';
            this.gpsLocation = data.gpsLocation;
            this.setValue(data);                        
        }),
      error => this.error = error
  }

  setCustomerInfo() {
    this.notify = '';
    this.submitted = true;
    if (this.updateForm.invalid) {
      return;
    }
    console.log(this.updateForm);
    this.getDataService.postData('/setCustomerInfo', {...this.updateForm.value, gpsLocation:this.gpsLocation})
      .subscribe(
        (data: any) => {
          console.log(data);
          if (data)
            this.setValue(data);
          this.notify = "User Updated Successfully";
        }),
      error => this.error = error
  }

  setValue(data) {
    this.updateForm.patchValue({
      name: data.name ? data.name : "",
      username: data.username ? data.username : "",
      contact: data.contact ? data.contact : "",
      address: {
        houseNumber: data.address.houseNumber ? data.address.houseNumber : "",
        city: data.address.city ? data.address.city : "empty",
        area: data.address.area ? data.address.area : "empty",
        society: data.address.society ? data.address.society : "empty",
        landmark: data.address.landmark ? data.address.landmark : "",
        parkingNumber: data.address.parkingNumber ? data.address.parkingNumber : "",
      },
      gpsLocation: this.gpsLocation ? this.gpsLocation : ""
    });
  }

  uploadImage(event) {
    this.fileupload = event.target.files;
    console.log('file', this.fileupload)
  }

  uploadFileToUrl(file, uploadUrl) {
    const options = {} as any;
    console.log('file', this.fileupload)
    const formData = new FormData();
    formData.append('customerId', this.user.customerId);
    formData.append("profile", this.fileupload[0]);
    this.getDataService.postData('/uploadImage', formData)
      .subscribe(
        (data: any) => {
          console.log(data);
          this.getCustomerInfo();
          this.notify = "User Updated Succesfully";
        }),
      error => this.error = error
  }

}
