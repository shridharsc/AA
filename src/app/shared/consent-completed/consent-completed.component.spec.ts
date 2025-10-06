import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsentCompletedComponent } from './consent-completed.component';

describe('ConsentCompletedComponent', () => {
  let component: ConsentCompletedComponent;
  let fixture: ComponentFixture<ConsentCompletedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConsentCompletedComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsentCompletedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
