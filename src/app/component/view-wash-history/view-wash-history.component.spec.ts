import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewWashHistoryComponent } from './view-wash-history.component';

describe('ViewWashHistoryComponent', () => {
  let component: ViewWashHistoryComponent;
  let fixture: ComponentFixture<ViewWashHistoryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ViewWashHistoryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewWashHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
