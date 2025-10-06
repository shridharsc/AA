import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AggregatorActionButtonComponent } from './aggregator-action-button.component';

describe('AggregatorActionButtonComponent', () => {
  let component: AggregatorActionButtonComponent;
  let fixture: ComponentFixture<AggregatorActionButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AggregatorActionButtonComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AggregatorActionButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
