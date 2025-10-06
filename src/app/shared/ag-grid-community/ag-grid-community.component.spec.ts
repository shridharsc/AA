import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgGridCommunityComponent } from './ag-grid-community.component';

describe('AgGridCommunityComponent', () => {
  let component: AgGridCommunityComponent;
  let fixture: ComponentFixture<AgGridCommunityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AgGridCommunityComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgGridCommunityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
