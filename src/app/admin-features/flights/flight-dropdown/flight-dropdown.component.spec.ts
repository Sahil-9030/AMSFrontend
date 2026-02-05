import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlightDropdownComponent } from './flight-dropdown.component';

describe('FlightDropdownComponent', () => {
  let component: FlightDropdownComponent;
  let fixture: ComponentFixture<FlightDropdownComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FlightDropdownComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FlightDropdownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
