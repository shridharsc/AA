import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgGridEnterpriseComponent } from './ag-grid-enterprise.component';

describe('AgGridEnterpriseComponent', () => {
  let component: AgGridEnterpriseComponent;
  let fixture: ComponentFixture<AgGridEnterpriseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AgGridEnterpriseComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgGridEnterpriseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
