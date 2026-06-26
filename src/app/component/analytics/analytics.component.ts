import { Component, OnInit } from '@angular/core';
import { GetDataService } from '../../services/getdata.service';

@Component({
  selector: 'app-analytics',
  templateUrl: './analytics.component.html',
  styleUrls: ['./analytics.component.css'],
  providers: [GetDataService]
})
export class AnalyticsComponent implements OnInit {

  public doughnutChartLabels = ['Checked In', 'Checked Out'];
  public doughnutChartData = [0,0];
  public doughnutChartType = 'doughnut';
  public doughnutChartOptions: any = {
    responsive: true,
  };
  private donutColors = [
    {
      backgroundColor: [
        '#ff5200',
        '#07ca43',
      ]
    }
  ];
  public total : any;

  constructor(public getDataService: GetDataService) {  }

  ngOnInit() {
  }

}
