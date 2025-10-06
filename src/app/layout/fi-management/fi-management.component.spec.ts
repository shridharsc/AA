import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FiManagementComponent } from './fi-management.component';

describe('FiManagementComponent', () => {
  let component: FiManagementComponent;
  let fixture: ComponentFixture<FiManagementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FiManagementComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FiManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
