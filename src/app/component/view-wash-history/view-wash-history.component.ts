import { Component, OnInit } from '@angular/core';
import { GetDataService } from '../../services/getdata.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-view-wash-history',
  templateUrl: './view-wash-history.component.html',
  styleUrls: ['./view-wash-history.component.css']
})
export class ViewWashHistoryComponent implements OnInit {

  error: any;
  notify: any;
  history:any = [];

  constructor(private getDataService: GetDataService,private route: ActivatedRoute) {  }

  ngOnInit() {
    this.route.params.subscribe(params => {      
      this.getWashHistory(params['id']);
   });
  }

  getWashHistory(number) {
    this.error = '';
    this.notify = '';

    this.getDataService.postData('/getWashHistory', {
      customerId: JSON.parse(localStorage.getItem('user')).customerId,
      number: number
    })
      .subscribe(
        (data: any) => {
          console.log(data);
          if(data){
            this.history = data;
          }
          
        }),
      error => this.error = error
  }

}
