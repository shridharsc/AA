import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FipAccountAggregatorComponent } from './fip-account-aggregator.component';

describe('FipAccountAggregatorComponent', () => {
  let component: FipAccountAggregatorComponent;
  let fixture: ComponentFixture<FipAccountAggregatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FipAccountAggregatorComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FipAccountAggregatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
