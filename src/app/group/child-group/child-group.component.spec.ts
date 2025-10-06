import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChildGroupComponent } from './child-group.component';

describe('ChildGroupComponent', () => {
  let component: ChildGroupComponent;
  let fixture: ComponentFixture<ChildGroupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChildGroupComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChildGroupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
