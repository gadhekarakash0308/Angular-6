import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { GetDataService } from '../../services/getdata.service';
import { isArray } from 'util';
import * as _ from "lodash";
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';

@Component({
  selector: 'app-add-vehicle',
  templateUrl: './add-vehicle.component.html',
  styleUrls: ['./add-vehicle.component.css'],
  providers: [GetDataService]
})

export class AddVehicleComponent implements OnInit {
  user: any;
  vehicleForm: FormGroup;
  vehicleAdded: any = [];
  submitted = false;
  error: any;
  notify: any;
  notifyVehicle: any;
  displayAction: boolean = true;
  currentVehicle: any;
  DDObj:any;
  vtypeDD:any;
  brandDD:any;
  modelDD:any;
  color:any;

  constructor(private formBuilder: FormBuilder, private getDataService: GetDataService, private spinnerService: Ng4LoadingSpinnerService) {
    this.DD();
    this.user = JSON.parse(localStorage.getItem('user'));
    this.getCustomerInfo();
   
  }

  ngOnInit() {
    this.vehicleForm = this.formBuilder.group({
      vtype: [{ id: 'empty', vtype: "Select" }, Validators.required],
      brand: [{ id: 'empty', brand: "Select" }, Validators.required],
      model: [{ id: 'empty', model: "Select" }, Validators.required],
      color: [{ id: 'empty', value: "Select" }, Validators.required],
      number: ['', Validators.required],
      parking: ['', Validators.required],
      parkingType:['',Validators.required]
    });
  }

  get formValue() {
    return this.vehicleForm.controls;
  }

  DD() {
    this.spinnerService.show();
    this.getDataService.getData('/getDD')
      .subscribe(data => {
        console.log('response', data);
        this.DDObj = data['vehicle'];
        this.vtypeDD = data['vehicle'].vtype;
        this.brandDD = data['vehicle'].brand;
        this.modelDD = data['vehicle'].model;
        this.color=data['vehicle'].color;
        this.spinnerService.hide();
      });
  }

  changeType(event) {
    if (this.formValue.vtype.value.id == 'empty') {
      this.brandDD = [{ id: 'empty', brand: "Select" }];
      this.modelDD = [{ id: 'empty', model: "Select" }];
    } else {
      this.brandDD = this.DDObj.brand.filter(obj => obj.bindtype === this.formValue.vtype.value.id);
      this.brandDD.unshift({ id: 'empty', brand: "Select" });
      this.modelDD = [{ id: 'empty', model: "Select" }];
    }
  }

  changeBrand(event) {
    if (this.formValue.brand.value.id == 'empty') {
      this.modelDD = [{ id: 'empty', model: "Select" }]
    } else {
      this.modelDD = this.DDObj.model.filter(obj => obj.bindbrand === parseInt(this.formValue.brand.value.id));
      this.modelDD.unshift({ id: 'empty', model: "Select" });
    }
  }

  getCustomerInfo() {
    this.clearNotify();
    this.getDataService.getData('/getCustomerInfo')
      .subscribe(
        (data: any) => {
          if (data && data.vehicle && isArray(data.vehicle)) {
            this.vehicleAdded = data.vehicle;
          }
        }),
      error => this.error = error;
  }

  addVehicle() {
    this.clearNotify();
    this.submitted = true;
    if (this.vehicleForm.invalid) {
      return;
    }
    this.notify = '';
    console.log(this.vehicleForm);
    this.getDataService.postData('/addVehicle', {
      username: this.user.username,
      vehicle: {
        vtype: this.formValue.vtype.value,
        brand: this.formValue.brand.value,
        model: this.formValue.model.value,
        color: this.formValue.color.value,
        number: this.formValue.number.value,
        parking: this.formValue.parking.value,
        parkingType:this.formValue.parkingType.value
      }
    }).subscribe(
      (data: any) => {
        this.error = data.message ? data.message : '';
        if(this.error) return;
        
        if (isArray(data)) {
          this.vehicleAdded = data;
          this.notify = "Vehicle Added Succesfully";
        }
      }),
      error => this.error = error;
  }

  editVehicle(vehicle) {
    this.clearNotify();
    this.formValue.vtype.disable(),
    this.formValue.brand.disable(),
    this.formValue.model.disable(),
    this.formValue.color.disable(),
    this.formValue.number.disable(),
    this.brandDD = this.DDObj.brand.filter(obj => obj.bindtype === vehicle.vtype.id);
    this.modelDD = this.DDObj.model.filter(obj => obj.bindbrand === vehicle.brand.id);
    this.vehicleForm.patchValue({
      color: vehicle.color,
      brand: vehicle.brand,
      model: vehicle.model,
      vtype: vehicle.vtype,
      number: vehicle.number,
      parking: vehicle.parking,
      parkingType:vehicle.parkingType
    });
    this.displayAction = false;
  }

  deleteObj(vehicle){    
    this.currentVehicle = vehicle;
  }

  deleteVehicle() {
    this.clearNotify();
    this.getDataService.postData('/deleteVehicle', {
      username: this.user.username,
      number: this.currentVehicle.number
    }).subscribe(
      (data: any) => {
        this.notify = "Vehicle Deleted Succesfully";
        if (data)
          this.vehicleAdded = data;
      }),
      error => this.error = error;
  }

  cancelEdit() {
    this.clearNotify();    
    this.formValue.vtype.enable(),
    this.formValue.brand.enable(),
    this.formValue.model.enable(),
    this.formValue.color.enable(),
    this.formValue.number.enable(),
    this.displayAction = true;
  }

  updateVehicle() {
    this.clearNotify();
    if (this.vehicleForm.invalid) {
      return;
    }
    this.getDataService.postData('/updateVehicle', {
      username: this.user.username,
      number: this.formValue.number.value,
      parking: this.formValue.parking.value,
      parkingType:this.formValue.parkingType.value
    })
      .subscribe(
        (data: any) => {
          console.log(data);
          if (isArray(data)) {
            this.vehicleAdded = data;
            this.notify = "Vehicle Updated Succesfully";
          }

        }),
      error => this.error = error
  }

  clearNotify(){
    this.notify = '';
    this.error = '';
  }

  compareFn(c1, c2): boolean {
    return c1 && c2 ? c1.id === c2.id : c1 === c2;
  }

}