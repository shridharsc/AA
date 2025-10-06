import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RaiseConsentModalComponent } from './raise-consent-modal.component';

describe('RaiseConsentModalComponent', () => {
  let component: RaiseConsentModalComponent;
  let fixture: ComponentFixture<RaiseConsentModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RaiseConsentModalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RaiseConsentModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
