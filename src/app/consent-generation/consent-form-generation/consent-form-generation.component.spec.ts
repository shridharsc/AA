import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsentFormGenerationComponent } from './consent-form-generation.component';

describe('ConsentFormGenerationComponent', () => {
  let component: ConsentFormGenerationComponent;
  let fixture: ComponentFixture<ConsentFormGenerationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConsentFormGenerationComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsentFormGenerationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
