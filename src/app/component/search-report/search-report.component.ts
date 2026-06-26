import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { GetDataService } from '../../services/getdata.service';
import * as moment from 'moment';
import * as _ from "lodash";

declare var jsPDF: any;

@Component({
  selector: 'app-search-report',
  templateUrl: './search-report.component.html',
  styleUrls: ['./search-report.component.css'],
  providers: [GetDataService]
})
export class SearchReportComponent implements OnInit {
  gridApi: any;
  gridColumnApi: any;
  printPending: boolean = false;
  searchFilter: any = {};
  payLoad: any = {};
  startDate: Date = new Date();

  @ViewChild("table")
  public table: ElementRef;


  columnDefs = [
    { headerName: 'Customer Id', field: 'customerId', autoHeight: true },
    { headerName: 'Number', field: 'vehicle.number', autoHeight: true},    
    { headerName: 'Wash Id', field: 'washId', autoHeight: true},       
    { headerName: 'Date', field: 'cleanedAt', autoHeight: true},
    { headerName: 'Cleaned By', field: 'cleanedBy', autoHeight: true},
    { headerName: 'Subscription Id', field: 'vehicle.subscriptionId', autoHeight: true},
    { headerName: 'Remaining Wash', field: 'vehicle.totalRemainingWash', autoHeight: true},
    { headerName: 'Amount', field: 'amount', autoHeight: true}
  ];
  columns = ['Customer Id','Number','Wash Id','Date','Cleaned By','Subscription Id','Remaining Wash','Amount'];  
  rowData: any;
  states: any = [];
  vehicleAdded:any;
  error:any;

  @ViewChild("gridWrap", { read: ElementRef })
  public gridWrap: ElementRef;

  constructor(private getDataService: GetDataService) {
    this.getSearchedInfo();

  }
  ngOnInit() {
    this.getCustomerInfo();
  }

  getSearchedInfo() {
    this.getDataService.postData('/getCustomerReport', {customerId:JSON.parse(localStorage.getItem('user')).customerId})
      .subscribe(
        (data: any) => {          
          this.rowData = this.formatSearchedData(data);;
        }),
      error => this.error = error;
  }

  getCustomerInfo() {
    this.getDataService.getData('/getCustomerInfo')
      .subscribe(
        (data: any) => {
          if (data && data.vehicle && _.isArray(data.vehicle)) {
            this.vehicleAdded = data.vehicle;             
          }
        }),
      error => this.error = error;
  }

  formatSearchedData(dataObj) {
    let tempObj = []
    tempObj = _.each(dataObj, (obj) => {
      if (obj['cleanedAt']) {
        return obj['cleanedAt'] = moment(obj['cleanedAt']).format('LLL');
      }
    })
    return tempObj;
  }

  onGridReady(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
      this.getSearchedInfo();
  }  

  downloadReport() {
    let params = {
      skipHeader: false,
      skipFooters: true,
      skipGroups: true,
      customHeader:"Customer Report",
      fileName: "report.csv"
    };
    this.gridApi.exportDataAsCsv(params);
  }

  searchVisitor() {
    let payload = this.createSearchPayload(this.searchFilter);
    payload.customerId = JSON.parse(localStorage.getItem('user')).customerId;
    this.getDataService.postData('/getCustomerReport', payload)
      .subscribe(
        (data: any) => {
          console.log('datet',data);
          this.rowData = this.formatSearchedData(data);
        }),
      error => this.error = error;    
  }

  onBtPrint() {
    var doc = new jsPDF('p','pt');
    doc.autoTable({
      html: '#table',
      columnStyles: {
        0: { cellWidth: 30 }        
      },
      styles: {
        fontSize: 7,
        minCellHeight:30
      },
      margin: 10,
      showHead: 'firstPage'
    });
    doc.setProperties({title: 'Customer Report'});
    doc.viewerPreferences({'DisplayDocTitle': true});
    doc.save('report.pdf');
  }

  createSearchPayload(payload) {
    this.payLoad = {}
    if (payload.FromDate && payload.ToDate)
      this.payLoad.date = { fromDate: payload.FromDate, toDate: payload.ToDate };
    
    if (payload.vehicle) {
      this.payLoad.number = payload.vehicle.number;
    }

    return this.payLoad;

  }

}
