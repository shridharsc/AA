import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FiuDetailsComponent } from './fiu-details.component';

describe('FiuDetailsComponent', () => {
  let component: FiuDetailsComponent;
  let fixture: ComponentFixture<FiuDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FiuDetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FiuDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
