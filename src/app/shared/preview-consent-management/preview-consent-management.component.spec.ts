import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreviewConsentManagementComponent } from './preview-consent-management.component';

describe('PreviewConsentManagementComponent', () => {
  let component: PreviewConsentManagementComponent;
  let fixture: ComponentFixture<PreviewConsentManagementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PreviewConsentManagementComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreviewConsentManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
