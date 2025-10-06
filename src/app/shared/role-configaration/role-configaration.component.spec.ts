import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoleConfigarationComponent } from './role-configaration.component';

describe('RoleConfigarationComponent', () => {
  let component: RoleConfigarationComponent;
  let fixture: ComponentFixture<RoleConfigarationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RoleConfigarationComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RoleConfigarationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
