import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductFytypeComponent } from './product-fytype.component';

describe('ProductFytypeComponent', () => {
  let component: ProductFytypeComponent;
  let fixture: ComponentFixture<ProductFytypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductFytypeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductFytypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
