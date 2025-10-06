import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageCropModelComponent } from './image-crop-model.component';

describe('ImageCropModelComponent', () => {
  let component: ImageCropModelComponent;
  let fixture: ComponentFixture<ImageCropModelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ImageCropModelComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImageCropModelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
