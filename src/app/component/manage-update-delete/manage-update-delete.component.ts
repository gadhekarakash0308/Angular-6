import { Component, OnInit } from '@angular/core';
import { ManageUserComponent } from '../manage-user/manage-user.component';
import { GetDataService } from '../../services/getdata.service';
import { LocalStoreService } from '../../services/local-store.service'
import { MatDialog } from '@angular/material';
import * as _ from "lodash";

@Component({
  selector: 'app-manage-update-delete',
  templateUrl: './manage-update-delete.component.html',
  styleUrls: ['./manage-update-delete.component.css'],
  providers: [GetDataService, ManageUserComponent, LocalStoreService]
})
export class ManageUpdateDeleteComponent implements OnInit {
  error: any;
  user: any = {
    username: '',
    name: '',
    role: '',
  };
  role: any;
  isdisabled: boolean = false;
  buttonValue: string = "Edit"
  constructor(public dialog: MatDialog, private manageuser: ManageUserComponent, private getDataService: GetDataService, private store: LocalStoreService) {
    this.getDataService.postData('/getUserDetail', { id: localStorage.getItem('detailId') })
      .subscribe(
        (data: any) => {
          this.user = { ...data };
        },
        error => this.error = error // error path
      );
  }

  ngOnInit() { }

  onUpdate() {
    this.getDataService.postData('/updateUser', this.user)
      .subscribe(
        (data: any) => {
          this.user = { ...data };
          this.isdisabled = false;
        },
        error => this.error = error // error path
      );
  }

  onDelete() {this.deleteUser();}
  
  deleteUser() {
    this.getDataService.postData('/deleteUser', { id: localStorage.getItem('detailId') })
      .subscribe(
        (data:any) => {
          console.log(data);
          alert("User Deleted Succesfully..");
          this.store.navigateUrl('/dashboard/conf');
        },
        error => this.error = error
      );
  }
  }
