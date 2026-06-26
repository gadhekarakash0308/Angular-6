import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageUpdateDeleteComponent } from './manage-update-delete.component';

describe('ManageUpdateDeleteComponent', () => {
  let component: ManageUpdateDeleteComponent;
  let fixture: ComponentFixture<ManageUpdateDeleteComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ManageUpdateDeleteComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ManageUpdateDeleteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
