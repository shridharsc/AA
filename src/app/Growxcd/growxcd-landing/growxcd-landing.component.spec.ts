import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GrowxcdLandingComponent } from './growxcd-landing.component';

describe('GrowxcdLandingComponent', () => {
  let component: GrowxcdLandingComponent;
  let fixture: ComponentFixture<GrowxcdLandingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GrowxcdLandingComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GrowxcdLandingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
