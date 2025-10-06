import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LinkAccountsViewDetailsComponent } from './link-accounts-view-details.component';

describe('LinkAccountsViewDetailsComponent', () => {
  let component: LinkAccountsViewDetailsComponent;
  let fixture: ComponentFixture<LinkAccountsViewDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LinkAccountsViewDetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LinkAccountsViewDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
