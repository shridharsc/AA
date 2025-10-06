import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserHeaderNameComponent } from './user-header-name.component';

describe('UserHeaderNameComponent', () => {
  let component: UserHeaderNameComponent;
  let fixture: ComponentFixture<UserHeaderNameComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserHeaderNameComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserHeaderNameComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
