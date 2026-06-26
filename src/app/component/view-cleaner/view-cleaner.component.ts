import { Component, OnInit } from '@angular/core';
import { GetDataService } from '../../services/getdata.service';

@Component({
  selector: 'app-view-cleaner',
  templateUrl: './view-cleaner.component.html',
  styleUrls: ['./view-cleaner.component.css']
})
export class ViewCleanerComponent implements OnInit {
  error: any;
  notify: any;
  cleanerInfo: any = {
    name: "",
    contact: "",
    role: "",
    empId: "",
    email: ""
  };

  ratingValue = 0;

  constructor(private getDataService: GetDataService) {
    this.getCleanerInfo();
  }

  ngOnInit() {
  }

  getCleanerInfo() {
    this.error = '';
    this.notify = '';

    this.getDataService.postData('/getCleanerDetail', { customerId: JSON.parse(localStorage.getItem('user')).customerId })
      .subscribe(
        (data: any) => {
          console.log(data);
          this.cleanerInfo = data;
        }),
      error => this.error = error
  }

  getValue(value){
    this.ratingValue = value;
  }

  rate(){
    this.error = '';
    this.notify = '';

    this.getDataService.postData('/sendRating', {       
      username:JSON.parse(localStorage.getItem('user')).username,
      empId: this.cleanerInfo.empId,
      rating: this.ratingValue

    })
      .subscribe(
        (data: any) => {
          console.log(data);
          this.notify = data.message;
        }),
      error => this.error = error
  }

}
