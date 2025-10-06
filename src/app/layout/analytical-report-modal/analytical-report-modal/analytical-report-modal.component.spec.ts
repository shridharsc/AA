import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnalyticalReportModalComponent } from './analytical-report-modal.component';

describe('AnalyticalReportModalComponent', () => {
  let component: AnalyticalReportModalComponent;
  let fixture: ComponentFixture<AnalyticalReportModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AnalyticalReportModalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AnalyticalReportModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
