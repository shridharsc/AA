import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AggregatorModalComponent } from './aggregator-modal.component';

describe('AggregatorModalComponent', () => {
  let component: AggregatorModalComponent;
  let fixture: ComponentFixture<AggregatorModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AggregatorModalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AggregatorModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
