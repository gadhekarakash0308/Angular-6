import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutCarcuroComponent } from './about-carcuro.component';

describe('AboutCarcuroComponent', () => {
  let component: AboutCarcuroComponent;
  let fixture: ComponentFixture<AboutCarcuroComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AboutCarcuroComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AboutCarcuroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
