import { Component, OnInit } from '@angular/core';
import { UserActionComponent } from '../user-action/user-action.component';
import { GetDataService } from '../../services/getdata.service';
import * as moment from 'moment';
import * as _ from "lodash";

@Component({
  selector: 'app-manage-user',
  templateUrl: './manage-user.component.html',
  styleUrls: ['./manage-user.component.css'],
  providers: [GetDataService]
})
export class ManageUserComponent implements OnInit {
  columnDefs = [
    { headerName: 'Name', field: 'name' },
    { headerName: 'Username', field: 'username' },
    { headerName: 'Modified By', field: 'modifiedBy' },
    { headerName: 'Modified At', field: 'modifiedAt', cellFormatter: this.formatDate },
    { headerName: 'User Role', field: 'role' },    
    { headerName: 'QR External', field: 'qrcodeExternal', autoHeight: true, cellRenderer: this.formRenderer, width: 90 },
    { headerName: 'QR Internal', field: 'qrcodeInternal', autoHeight: true, cellRenderer: this.formRenderer, width: 90 },
    { headerName: 'Action', field: 'action', autoHeight: true, cellRendererFramework: UserActionComponent, width: 110 },
    { headerName: 'Id', field: '_id', hide: true }
  ];

  tabs: any = [];
  role: any = [];
  public user: any = {};
  currentTab = 'View';
  rowData: any = [];
  error = '';
  notify = '';

  constructor(private getDataService: GetDataService) {
    this.tabs = ['Create', 'View'];
    this.role = ['cleaner', 'customer'];
    this.viewCapture();
  }

  ngOnInit() {
  }

  formRenderer(params){
    if(params.value) {
      return '<img src="' + params.value + '" height="60" width="60" />';
    } else {
      return "";
    }
  }
  public formatDate(param) {
    return param.value ? moment(param.value).format('LLL') : '';
  } 

  tabClicked(current) {
    console.log(current);
    this.currentTab = current;
    if (current.toLowerCase() === 'view') {
      this.viewCapture();
    }
  }
  createUser() {
    if(this.user.password === this.user.cpassword){
      this.getDataService.postData('/createUser', this.user)
      .subscribe(
        (data) => {
          this.error = _.has(data,'error') ? data['error'] : '';
          this.notify = _.isNull(data) ? 'User Created Succesfully..' : '';
        }, // success path
        error => this.error = error // error path
      );
    } else {
      this.error = "Password and Confirm Password doesn't match";
    }
    
  }

  public viewCapture() {
    this.getDataService.getData('/getUserList')
      .subscribe(data => {
        console.log('response', data);
        this.rowData = data;
      });
  }



}
