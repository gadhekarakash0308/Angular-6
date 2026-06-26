import { Injectable } from '@angular/core';
import { Router } from '@angular/router';


@Injectable()

export class LocalStoreService {
  localAppData: any;
  constructor(private router: Router) { }

  saveData(localObj) {
    if (localObj)
      this.localAppData = { ...localObj };
  }

  getData(key: string) {
    return key ? this.localAppData[key] : 'No Data Found';
  }

  navigateUrl(url) {
    this.router.navigate([url]);
  }

}
