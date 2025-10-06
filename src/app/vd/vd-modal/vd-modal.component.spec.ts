import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VdModalComponent } from './vd-modal.component';

describe('VdModalComponent', () => {
  let component: VdModalComponent;
  let fixture: ComponentFixture<VdModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VdModalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VdModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
