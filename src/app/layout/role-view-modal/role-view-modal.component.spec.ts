import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoleViewModalComponent } from './role-view-modal.component';

describe('RoleViewModalComponent', () => {
  let component: RoleViewModalComponent;
  let fixture: ComponentFixture<RoleViewModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RoleViewModalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RoleViewModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
