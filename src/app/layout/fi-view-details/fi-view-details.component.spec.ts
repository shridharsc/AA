import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FiViewDetailsComponent } from './fi-view-details.component';

describe('FiViewDetailsComponent', () => {
  let component: FiViewDetailsComponent;
  let fixture: ComponentFixture<FiViewDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FiViewDetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FiViewDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
