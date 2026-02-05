import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewCarrierShortComponent } from './view-carrier-short.component';

describe('ViewCarrierShortComponent', () => {
  let component: ViewCarrierShortComponent;
  let fixture: ComponentFixture<ViewCarrierShortComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ViewCarrierShortComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewCarrierShortComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
