import { Component, OnInit } from '@angular/core';
import { LocalStoreService } from '../../services/local-store.service'

@Component({
  selector: 'app-user-action',
  templateUrl: './user-action.component.html',
  styleUrls: ['./user-action.component.css'],
  providers: [LocalStoreService]
})
export class UserActionComponent implements OnInit {
  private params: any;
  private error :any;
  constructor(private localStore: LocalStoreService) { }

  ngOnInit() {
  }

  agInit(params): void {
    this.params = params;
  }

  update() {
    localStorage.setItem('detailId', this.params.data._id);
    this.localStore.navigateUrl('/dashboard/conf/manageaction');
  }
}