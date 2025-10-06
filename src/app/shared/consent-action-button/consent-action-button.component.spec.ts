import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsentActionButtonComponent } from './consent-action-button.component';

describe('ConsentActionButtonComponent', () => {
  let component: ConsentActionButtonComponent;
  let fixture: ComponentFixture<ConsentActionButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConsentActionButtonComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsentActionButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
