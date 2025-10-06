import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddRoleModelComponent } from './add-role-model.component';

describe('AddRoleModelComponent', () => {
  let component: AddRoleModelComponent;
  let fixture: ComponentFixture<AddRoleModelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddRoleModelComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddRoleModelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
