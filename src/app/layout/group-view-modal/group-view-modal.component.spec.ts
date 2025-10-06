import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GroupViewModalComponent } from './group-view-modal.component';

describe('GroupViewModalComponent', () => {
  let component: GroupViewModalComponent;
  let fixture: ComponentFixture<GroupViewModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GroupViewModalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GroupViewModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
