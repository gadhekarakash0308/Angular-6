import { Component, OnInit } from '@angular/core';
import { GetDataService } from '../../services/getdata.service';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';

@Component({
  selector: 'app-customer-feedback',
  templateUrl: './customer-feedback.component.html',
  styleUrls: ['./customer-feedback.component.css']
})
export class CustomerFeedbackComponent implements OnInit {
  error: any;
  notify: any;
  feedback: any;

  constructor(private getDataService: GetDataService, private spinnerService: Ng4LoadingSpinnerService) { }

  ngOnInit() {
  }

  sendFeedback() {
    this.error = '';
    this.notify = '';
    this.spinnerService.show();
    this.getDataService.postData('/sendFeedback', {
      username: JSON.parse(localStorage.getItem('user')).username,
      feedback: this.feedback
    })
      .subscribe(
        (data: any) => {
          this.spinnerService.hide();
          console.log(data);
          this.notify = data.message;
        }),
      error => this.error = error
  }
}
