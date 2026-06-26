import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewCleanerComponent } from './view-cleaner.component';

describe('ViewCleanerComponent', () => {
  let component: ViewCleanerComponent;
  let fixture: ComponentFixture<ViewCleanerComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ViewCleanerComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewCleanerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
