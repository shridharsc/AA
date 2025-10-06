import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FiActionButtonComponent } from './fi-action-button.component';

describe('FiActionButtonComponent', () => {
  let component: FiActionButtonComponent;
  let fixture: ComponentFixture<FiActionButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FiActionButtonComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FiActionButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
