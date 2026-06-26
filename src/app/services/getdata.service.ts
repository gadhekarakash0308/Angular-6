import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import * as moment from 'moment';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';

@Injectable()
export class GetDataService {

  constructor(private http: HttpClient, private spinnerService: Ng4LoadingSpinnerService) { }


  navigateUrl(router, url){
    router.navigate([url]);
  }

  postData(url, payload){
    return this.http.post(url, payload);
  }

  getData(url){
    return this.http.get(url);
  }

  getDataParams(url,params){
    return this.http.get(url,params);
  }

  compareObjects(o1: any, o2: any): boolean {
    return o1.value === o2.value && o1.empId === o2.empId;
  }

  formatDate(param) {
    return param.value ? moment(param.value).format('LLL') : '';
  }
  
}
