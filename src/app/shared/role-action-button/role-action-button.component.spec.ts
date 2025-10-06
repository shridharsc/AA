import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoleActionButtonComponent } from './role-action-button.component';

describe('RoleActionButtonComponent', () => {
  let component: RoleActionButtonComponent;
  let fixture: ComponentFixture<RoleActionButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RoleActionButtonComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RoleActionButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
