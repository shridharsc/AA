import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsentPreviewComponent } from './consent-preview.component';

describe('ConsentPreviewComponent', () => {
  let component: ConsentPreviewComponent;
  let fixture: ComponentFixture<ConsentPreviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConsentPreviewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsentPreviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
