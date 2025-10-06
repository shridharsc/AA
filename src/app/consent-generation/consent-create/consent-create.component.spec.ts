import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsentCreateComponent } from './consent-create.component';

describe('ConsentCreateComponent', () => {
  let component: ConsentCreateComponent;
  let fixture: ComponentFixture<ConsentCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConsentCreateComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsentCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
